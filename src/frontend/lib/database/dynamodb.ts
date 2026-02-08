/**
 * Cliente DynamoDB centralizado
 * Seguindo o princípio DRY e Dependency Inversion (SOLID)
 */

import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

// Configuração centralizada
const hasStaticCredentials =
  !!process.env.DYNAMODB_ACCESS_KEY_ID && !!process.env.DYNAMODB_SECRET_ACCESS_KEY;

const config = {
  ...(hasStaticCredentials
    ? {
        credentials: {
          accessKeyId: process.env.DYNAMODB_ACCESS_KEY_ID as string,
          secretAccessKey: process.env.DYNAMODB_SECRET_ACCESS_KEY as string,
        },
      }
    : {}),
  region: process.env.AWS_REGION || 'us-east-2',
};

// Cliente DynamoDB singleton
const dbClient = new DynamoDBClient(config);
export const docClient = DynamoDBDocumentClient.from(dbClient);

// Nomes das tabelas centralizados
export const TABLES = {
  TRANSFORMERS: process.env.DYNAMODB_TRANSFORMERS_TABLE || 'termosense_transformers',
  DATA: process.env.DYNAMODB_DATA_TABLE || 'termosense_data',
} as const;

export type TableName = typeof TABLES[keyof typeof TABLES];
