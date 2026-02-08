import { ScanCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import { NextResponse } from 'next/server';
import { isMockMode } from '@/lib/runtime/mode';
import { mockGetTransformersResponse } from '@/lib/mocks';
import { docClient, TABLES } from '@/lib/database/dynamodb';

// Tabelas
const TRANSFORMERS_TABLE = TABLES.TRANSFORMERS;
const DATA_TABLE = TABLES.DATA;
const HISTOGRAM_TABLE = process.env.DYNAMODB_HISTOGRAM_TABLE || 'termosense_histogram';
const ALERTS_TABLE = process.env.DYNAMODB_ALERTS_TABLE || 'termosense_alerts';

// Thresholds
const WARNING_POINTS_THRESHOLD = 5;
const CRITICAL_TEMP_THRESHOLD = 65;
const SEVERE_TEMP_THRESHOLD = 50;

/**
 * Mapa simulado de localizações da COPEL
 * Simula a resposta da API oficial que retorna localização baseado na assinatura do transformador
 */
const COPEL_LOCATION_MAP: Record<string, { address: string; city: string; lat: number; lng: number }> = {
  // Centro de Curitiba
  'TR-002': { address: 'Av. Prof. Almeida Prado, 520 - Butantã', city: 'São Paulo', lat: -23.555331, lng: -46.734554 },
  
  // Fallback genérico para signatures não mapeadas
  'DEFAULT': { address: 'Rua das Flores, 100', city: 'Curitiba', lat: -25.4300, lng: -49.2700 },
};

/**
 * Simula busca na API da COPEL para obter localização do transformador
 */
function getCopelLocation(signature: string): { address: string; city: string; lat: number; lng: number } {
  return COPEL_LOCATION_MAP[signature] || COPEL_LOCATION_MAP['DEFAULT'];
}

interface TransformerData {
  id: string; // ID do dispositivo
  name: string; // signature do transformador
  address: string; // Endereço do transformador
  city: string; // Cidade
  temperature: number;
  lastUpdate: string;
  status: 'critical' | 'severe' | 'adequate';
  hasWarning: boolean; // warning_points >= 5
  hasAlert: boolean; // tem registro na tabela de alertas (>80°C)
  location: {
    lat: number;
    lng: number;
  };
}

function getStatus(
  temperature: number,
  hasAlert: boolean,
  warningPoints: number
): 'critical' | 'severe' | 'adequate' {
  // Crítico: está na tabela _alerts OU (warning_points >= 5 E temperatura crítica)
  if (hasAlert) return 'critical';
  if (warningPoints >= WARNING_POINTS_THRESHOLD && temperature >= CRITICAL_TEMP_THRESHOLD) {
    return 'critical';
  }
  
  // Precário/Severe: warning_points >= 5 E temperatura em estado precário
  if (warningPoints >= WARNING_POINTS_THRESHOLD && temperature >= SEVERE_TEMP_THRESHOLD) {
    return 'severe';
  }
  
  // Adequado: não se encaixa nas regras acima
  return 'adequate';
}

function formatTime(timestamp: number): string {
  const date = new Date(timestamp * 1000);
  // Formatar no fuso horário de São Paulo (UTC-3)
  const options: Intl.DateTimeFormatOptions = {
    timeZone: 'America/Sao_Paulo',
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  };
  const formatted = date.toLocaleString('pt-BR', options);
  // Formato: "05/12, 14:30" -> "05/12 às 14:30"
  return formatted.replace(',', ' às');
}

export async function GET() {
  if (isMockMode()) {
    return NextResponse.json(mockGetTransformersResponse());
  }

  try {
    // 1. Buscar todos os transformadores vinculados (signature é a partition key)
    const transformersResponse = await docClient.send(new ScanCommand({
      TableName: TRANSFORMERS_TABLE,
    }));
    const transformers = transformersResponse.Items || [];

    // 2. Buscar histograma de warnings (warning_points >= 5 ativa alerta)
    const histogramResponse = await docClient.send(new ScanCommand({
      TableName: HISTOGRAM_TABLE,
    }));
    const histogramMap = new Map<string, number>();
    (histogramResponse.Items || []).forEach(item => {
      if (item.id) {
        histogramMap.set(item.id, item.warning_points || 0);
      }
    });

    // 3. Buscar alertas ativos (qualquer registro = temperatura > 80°C)
    const alertsResponse = await docClient.send(new ScanCommand({
      TableName: ALERTS_TABLE,
    }));
    const alertsSet = new Set<string>();
    (alertsResponse.Items || []).forEach(item => {
      if (item.id) alertsSet.add(item.id);
    });

    // 4. Para cada transformador, buscar última leitura de temperatura
    const sevenDaysAgo = Math.floor(Date.now() / 1000) - (7 * 24 * 60 * 60);

    const transformerDataPromises = transformers.map(async (transformer) => {
      const deviceId = transformer.id;
      const signature = transformer.signature;
      
      // Buscar localização simulada da COPEL
      const copelLocation = getCopelLocation(signature);

      try {
        // Buscar última leitura do dispositivo
        const queryCommand = new QueryCommand({
          TableName: DATA_TABLE,
          KeyConditionExpression: "#id = :id AND sample_time >= :start",
          ExpressionAttributeNames: {
            "#id": "id",
          },
          ExpressionAttributeValues: {
            ":id": deviceId,
            ":start": sevenDaysAgo,
          },
          ScanIndexForward: false, // Mais recente primeiro
          Limit: 1,
        });

        const dataResponse = await docClient.send(queryCommand);
        const latestReading = dataResponse.Items?.[0];

        const temperature = latestReading?.temperature ?? 0;
        const lastUpdate = latestReading?.sample_time 
          ? formatTime(latestReading.sample_time)
          : '--:--';

        const warningPoints = histogramMap.get(deviceId) || 0;
        const hasAlert = alertsSet.has(deviceId);

        return {
          id: deviceId,
          name: signature,
          address: copelLocation.address,
          city: copelLocation.city,
          temperature,
          lastUpdate,
          status: getStatus(temperature, hasAlert, warningPoints),
          hasWarning: warningPoints >= WARNING_POINTS_THRESHOLD,
          hasAlert,
          location: {
            lat: copelLocation.lat,
            lng: copelLocation.lng,
          },
        } as TransformerData;
      } catch (error) {
        console.error(`Erro ao buscar dados do transformador ${signature} (device: ${deviceId}):`, error);
        return {
          id: deviceId,
          name: signature,
          address: copelLocation.address,
          city: copelLocation.city,
          temperature: 0,
          lastUpdate: '--:--',
          status: 'adequate' as const,
          hasWarning: false,
          hasAlert: false,
          location: {
            lat: copelLocation.lat,
            lng: copelLocation.lng,
          },
        };
      }
    });

    const transformerData = await Promise.all(transformerDataPromises);  

    // Ordenar por temperatura decrescente
    transformerData.sort((a, b) => b.temperature - a.temperature);

    // Calcular estatísticas
    const stats = {
      total: transformerData.length,
      critical: transformerData.filter(t => t.status === 'critical').length,
      severe: transformerData.filter(t => t.status === 'severe').length,
      adequate: transformerData.filter(t => t.status === 'adequate').length,
      withWarnings: transformerData.filter(t => t.hasWarning).length,
      withAlerts: transformerData.filter(t => t.hasAlert).length,
    };

    return NextResponse.json({
      transformers: transformerData,
      stats,
    });

  } catch (error) {
    console.error("DynamoDB Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}
