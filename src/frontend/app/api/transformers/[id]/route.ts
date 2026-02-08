import { QueryCommand, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { NextRequest, NextResponse } from 'next/server';
import { isMockMode } from '@/lib/runtime/mode';
import { mockGetTransformerDetailResponse } from '@/lib/mocks';
import { docClient, TABLES } from '@/lib/database/dynamodb';
const TRANSFORMERS_TABLE = TABLES.TRANSFORMERS;
const DATA_TABLE = TABLES.DATA;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: deviceId } = await params; // deviceId passado na URL
  const searchParams = request.nextUrl.searchParams;
  const startTimeParam = searchParams.get('start_time');
  const endTimeParam = searchParams.get('end_time');

  let startDate: Date;
  let endDate: Date;

  // Helper to parse dd-mm-yyyy
  const parseDate = (str: string) => {
    const [day, month, year] = str.split('-').map(Number);
    return new Date(year, month - 1, day);
  };

  if (startTimeParam) {
    startDate = parseDate(startTimeParam);
  } else {
    startDate = new Date();
    startDate.setDate(startDate.getDate() - 7);
  }

  if (endTimeParam) {
    endDate = parseDate(endTimeParam);
    // Set to end of day to include the full day
    endDate.setHours(23, 59, 59, 999);
  } else {
    endDate = new Date();
  }

  // Ensure valid dates
  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
    return NextResponse.json({ error: "Invalid date format. Use dd-mm-yyyy" }, { status: 400 });
  }

  // Convert to Unix timestamp in seconds (same format as stored in DynamoDB)
  const startTimestamp = Math.floor(startDate.getTime() / 1000);
  const endTimestamp = Math.floor(endDate.getTime() / 1000);

  if (isMockMode()) {
    return NextResponse.json(mockGetTransformerDetailResponse(deviceId, startTimestamp, endTimestamp));
  }

  try {
    // Buscar dados de temperatura da tabela termosense_data usando deviceId
    const dataCommand = new QueryCommand({
      TableName: DATA_TABLE,
      KeyConditionExpression: "id = :id AND sample_time BETWEEN :start AND :end",
      ExpressionAttributeValues: {
        ":id": deviceId,
        ":start": startTimestamp,
        ":end": endTimestamp,
      },
      ScanIndexForward: true, // Ascending order (oldest to newest)
    });

    // Buscar informações do transformador (precisa encontrar pelo deviceId, não pela signature)
    const transformersCommand = new ScanCommand({
      TableName: TRANSFORMERS_TABLE,
      FilterExpression: "id = :deviceId",
      ExpressionAttributeValues: {
        ":deviceId": deviceId,
      },
    });

    const [dataResponse, transformersResponse] = await Promise.all([
      docClient.send(dataCommand),
      docClient.send(transformersCommand)
    ]);

    const items = dataResponse.Items || [];
    const transformer = transformersResponse.Items?.[0] || {};

    // Temperatura atual = último registro em ordem crescente
    const currentTemperature = items.length > 0 ? items[items.length - 1] : null;

    console.log(`[API /transformers/${deviceId}] Found ${items.length} temperature readings between ${startTimestamp} and ${endTimestamp}`);

    return NextResponse.json({
      data: items.map(item => ({
        id: item.id,
        sample_time: item.sample_time,
        temperature: item.temperature,
      })),
      current: currentTemperature ? {
        temperature: currentTemperature.temperature,
        sample_time: currentTemperature.sample_time,
      } : null,
      transformer: {
        id: transformer.id || deviceId,
        signature: transformer.signature || deviceId,
        name: transformer.signature || transformer.id || deviceId,
      },
      meta: {
        count: items.length,
        start_time: startTimestamp,
        end_time: endTimestamp,
      },
    });

  } catch (error) {
    console.error("DynamoDB Error:", error);
    return NextResponse.json({ error: "Internal Server Error", details: error instanceof Error ? error.message : String(error) }, { status: 500 });
  }
}
