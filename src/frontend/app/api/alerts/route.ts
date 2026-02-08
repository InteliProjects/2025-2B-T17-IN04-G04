import { ScanCommand } from "@aws-sdk/lib-dynamodb";
import { NextResponse } from 'next/server';
import { isMockMode } from '@/lib/runtime/mode';
import { mockGetAlertsResponse } from '@/lib/mocks';
import { docClient, TABLES } from '@/lib/database/dynamodb';

// Tabelas
const TRANSFORMERS_TABLE = TABLES.TRANSFORMERS;
const ALERTS_TABLE = process.env.DYNAMODB_ALERTS_TABLE || 'termosense_alerts';
const HISTOGRAM_TABLE = process.env.DYNAMODB_HISTOGRAM_TABLE || 'termosense_histogram';

// Thresholds
const WARNING_POINTS_THRESHOLD = 5;

/**
 * Mapa simulado de localizações da COPEL
 */
const COPEL_LOCATION_MAP: Record<string, { address: string; city: string; lat: number; lng: number }> = {
  'TR-002': { address: 'Av. Prof. Almeida Prado, 520 - Butantã', city: 'São Paulo', lat: -23.555331, lng: -46.734554 },
  'DEFAULT': { address: 'Rua das Flores, 100', city: 'Curitiba', lat: -25.4300, lng: -49.2700 },
};

function getCopelLocation(signature: string): { address: string; city: string; lat: number; lng: number } {
  return COPEL_LOCATION_MAP[signature] || COPEL_LOCATION_MAP['DEFAULT'];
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

interface AlertData {
  id: string;
  signature: string;
  address: string;
  city: string;
  temperature: number;
  sampleTime: string;
  createdAt: string;
  location: {
    lat: number;
    lng: number;
  };
}

interface WarningData {
  id: string;
  signature: string;
  address: string;
  city: string;
  warningPoints: number;
  location: {
    lat: number;
    lng: number;
  };
}

export async function GET() {
  if (isMockMode()) {
    return NextResponse.json(mockGetAlertsResponse());
  }

  try {
    // 1. Buscar todos os transformadores vinculados para mapear id -> signature
    const transformersResponse = await docClient.send(new ScanCommand({
      TableName: TRANSFORMERS_TABLE,
    }));
    const transformers = transformersResponse.Items || [];
    
    // Criar mapa de id -> signature
    const idToSignatureMap = new Map<string, string>();
    transformers.forEach(t => {
      if (t.id && t.signature) {
        idToSignatureMap.set(t.id, t.signature);
      }
    });

    // 2. Buscar todos os alertas da tabela termosense_alerts
    const alertsResponse = await docClient.send(new ScanCommand({
      TableName: ALERTS_TABLE,
    }));
    const alertsItems = alertsResponse.Items || [];

    // 3. Buscar histograma de warnings
    const histogramResponse = await docClient.send(new ScanCommand({
      TableName: HISTOGRAM_TABLE,
    }));
    const histogramItems = histogramResponse.Items || [];

    // Processar alertas críticos (da tabela alerts)
    const alerts: AlertData[] = alertsItems.map(alert => {
      const deviceId = alert.id;
      const signature = idToSignatureMap.get(deviceId) || `Device-${deviceId}`;
      const copelLocation = getCopelLocation(signature);

      return {
        id: deviceId,
        signature,
        address: copelLocation.address,
        city: copelLocation.city,
        temperature: alert.temperature || 0,
        sampleTime: alert.sample_time ? formatTime(alert.sample_time) : '--:--',
        createdAt: alert.created_at ? formatTime(alert.created_at) : '--:--',
        location: {
          lat: copelLocation.lat,
          lng: copelLocation.lng,
        },
      };
    });

    // Processar warnings (warning_points >= 5, mas não está em alerts)
    const alertIds = new Set(alertsItems.map(a => a.id));
    const warnings: WarningData[] = histogramItems
      .filter(h => h.warning_points >= WARNING_POINTS_THRESHOLD && !alertIds.has(h.id))
      .map(h => {
        const deviceId = h.id;
        const signature = idToSignatureMap.get(deviceId) || `Device-${deviceId}`;
        const copelLocation = getCopelLocation(signature);

        return {
          id: deviceId,
          signature,
          address: copelLocation.address,
          city: copelLocation.city,
          warningPoints: h.warning_points,
          location: {
            lat: copelLocation.lat,
            lng: copelLocation.lng,
          },
        };
      });

    // Ordenar alertas por temperatura decrescente
    alerts.sort((a, b) => b.temperature - a.temperature);

    // Ordenar warnings por warning_points decrescente
    warnings.sort((a, b) => b.warningPoints - a.warningPoints);

    return NextResponse.json({
      alerts,
      warnings,
      stats: {
        totalAlerts: alerts.length,
        totalWarnings: warnings.length,
        total: alerts.length + warnings.length,
      },
    });

  } catch (error) {
    console.error("DynamoDB Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}
