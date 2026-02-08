/**
 * Tipos e interfaces compartilhados do domínio TermoSense
 */

// ====== Entidades de Domínio ======

export interface TransformerLink {
  signature: string; // Assinatura/número de série do transformador (PARTITION KEY)
  id: string; // ID do dispositivo IoT vinculado
  registeredAt: string; // Data de criação (ISO 8601)
  updatedAt: string; // Data da última atualização (ISO 8601)
  address?: string; // Endereço do transformador
  location?: {
    lat: number;
    lng: number;
    address?: string;
  };
}

export interface Sensor {
  id: string;
  lastReading?: number;
  lastUpdate?: string;
  isLinked: boolean;
  linkedTo?: string;
}

// ====== DTOs de Request ======

export interface CreateLinkRequestDTO {
  id: string; // ID do dispositivo IoT
  signature: string; // Assinatura do transformador
  address?: string;
  location?: {
    lat: number;
    lng: number;
    address?: string;
  };
}

export interface CheckConflictRequestDTO {
  id?: string; // ID do dispositivo IoT
  signature?: string; // Assinatura do transformador
}

// ====== DTOs de Response ======

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  details?: string;
}

export interface LinkResponseDTO {
  id: string;
  signature: string;
  registeredAt: string;
  updatedAt: string;
  isUpdate: boolean;
}

export interface ConflictCheckResult {
  hasConflict: boolean;
  conflictType?: 'device' | 'signature' | 'both';
  existingDevice?: {
    id: string;
    signature: string;
    registeredAt: string;
  };
  existingSignature?: {
    id: string;
    signature: string;
    registeredAt: string;
  };
  message?: string;
}

export interface ListLinksResponseDTO {
  success: boolean;
  links: TransformerLink[];
  total: number;
}

// ====== Enums e Constantes ======

export type TransformerStatus = 'critical' | 'severe' | 'adequate';

export const TEMPERATURE_THRESHOLDS = {
  CRITICAL: 65,
  SEVERE: 50,
} as const;

export function getStatusFromTemperature(temperature: number): TransformerStatus {
  if (temperature >= TEMPERATURE_THRESHOLDS.CRITICAL) return 'critical';
  if (temperature >= TEMPERATURE_THRESHOLDS.SEVERE) return 'severe';
  return 'adequate';
}
