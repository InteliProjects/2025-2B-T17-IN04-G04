/**
 * Validadores e schemas de validação
 * Seguindo o princípio de Single Responsibility (SOLID)
 */

import { CreateLinkRequestDTO, CheckConflictRequestDTO } from '../types';

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Valida se uma string não está vazia
 */
export function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Valida o DTO de criação/atualização de vínculo
 */
export function validateCreateLinkDTO(data: unknown): ValidationResult {
  const errors: string[] = [];

  if (!data || typeof data !== 'object') {
    return { isValid: false, errors: ['Dados inválidos'] };
  }

  const dto = data as Partial<CreateLinkRequestDTO>;

  if (!isNonEmptyString(dto.id)) {
    errors.push('ID do dispositivo IoT é obrigatório');
  }

  if (!isNonEmptyString(dto.signature)) {
    errors.push('Assinatura do transformador é obrigatória');
  }

  // Validação de formato do ID (pode ser customizada conforme regras de negócio)
  if (dto.id && dto.id.trim().length < 3) {
    errors.push('ID do dispositivo deve ter pelo menos 3 caracteres');
  }

  // Validação de formato da assinatura
  if (dto.signature && dto.signature.trim().length < 2) {
    errors.push('Assinatura do transformador deve ter pelo menos 2 caracteres');
  }

  // Validação de localização (se fornecida)
  if (dto.location) {
    if (typeof dto.location.lat !== 'number' || typeof dto.location.lng !== 'number') {
      errors.push('Localização deve conter coordenadas válidas (lat, lng)');
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Valida o DTO de verificação de conflitos
 */
export function validateCheckConflictDTO(data: unknown): ValidationResult {
  const errors: string[] = [];

  if (!data || typeof data !== 'object') {
    return { isValid: false, errors: ['Dados inválidos'] };
  }

  const dto = data as Partial<CheckConflictRequestDTO>;

  // Pelo menos um campo deve ser fornecido
  if (!isNonEmptyString(dto.id) && !isNonEmptyString(dto.signature)) {
    errors.push('Forneça pelo menos o ID do dispositivo ou a assinatura do transformador');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Sanitiza strings de entrada
 */
export function sanitizeString(value: string): string {
  return value.trim();
}

/**
 * Sanitiza o DTO de criação de vínculo
 */
export function sanitizeCreateLinkDTO(dto: CreateLinkRequestDTO): CreateLinkRequestDTO {
  return {
    ...dto,
    id: sanitizeString(dto.id),
    signature: sanitizeString(dto.signature),
    address: dto.address ? sanitizeString(dto.address) : undefined,
  };
}
