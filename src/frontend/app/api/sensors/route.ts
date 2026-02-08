import { ScanCommand } from "@aws-sdk/lib-dynamodb";
import { NextResponse } from 'next/server';
import { isMockMode } from '@/lib/runtime/mode';
import { mockGetSensorsResponse } from '@/lib/mocks';
import { docClient, TABLES } from '@/lib/database/dynamodb';
const TRANSFORMERS_TABLE = TABLES.TRANSFORMERS;
const DATA_TABLE = TABLES.DATA;

export interface Sensor {
  id: string;
  lastReading?: number;
  lastUpdate?: string;
  isLinked: boolean;
  linkedTo?: string; // signature do transformador
}

export async function GET() {
  if (isMockMode()) {
    return NextResponse.json(mockGetSensorsResponse());
  }

  try {
    // 1. Buscar todos os IDs únicos de sensores na tabela de dados
    const dataScanCommand = new ScanCommand({
      TableName: DATA_TABLE,
      ProjectionExpression: 'id, sample_time, temperature',
    });
    
    const dataResponse = await docClient.send(dataScanCommand);
    const dataItems = dataResponse.Items || [];

    // 2. Buscar todos os transformadores já registrados
    const transformersScanCommand = new ScanCommand({
      TableName: TRANSFORMERS_TABLE,
    });

    const transformersResponse = await docClient.send(transformersScanCommand);
    const transformers = transformersResponse.Items || [];

    // Criar um mapa de IDs de sensores já vinculados
    const linkedSensorsMap = new Map<string, string>();
    transformers.forEach((t) => {
      if (t.id) {
        linkedSensorsMap.set(t.id, t.signature || t.id);
      }
    });

    // 3. Agrupar leituras por sensor e pegar a mais recente
    const sensorReadings = new Map<string, { temperature: number; sample_time: number }>();
    
    dataItems.forEach((item) => {
      const sensorId = item.id;
      const currentReading = sensorReadings.get(sensorId);
      
      if (!currentReading || item.sample_time > currentReading.sample_time) {
        sensorReadings.set(sensorId, {
          temperature: item.temperature,
          sample_time: item.sample_time,
        });
      }
    });

    // 4. Criar lista de sensores
    const sensors: Sensor[] = [];
    const processedIds = new Set<string>();

    sensorReadings.forEach((reading, sensorId) => {
      if (!processedIds.has(sensorId)) {
        processedIds.add(sensorId);
        const isLinked = linkedSensorsMap.has(sensorId);
        
        sensors.push({
          id: sensorId,
          lastReading: reading.temperature,
          lastUpdate: reading.sample_time 
            ? new Date(reading.sample_time * 1000).toISOString()
            : undefined,
          isLinked,
          linkedTo: isLinked ? linkedSensorsMap.get(sensorId) : undefined,
        });
      }
    });

    // Separar sensores vinculados e não vinculados
    const pendingSensors = sensors.filter(s => !s.isLinked);
    const linkedSensors = sensors.filter(s => s.isLinked);

    return NextResponse.json({
      sensors,
      pending: pendingSensors,
      linked: linkedSensors,
      stats: {
        total: sensors.length,
        pending: pendingSensors.length,
        linked: linkedSensors.length,
      },
    });

  } catch (error) {
    console.error("Error fetching sensors:", error);
    return NextResponse.json(
      { error: "Internal Server Error", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}
