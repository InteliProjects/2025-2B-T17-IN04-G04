/**
 * Serviço de gerenciamento de vínculos dispositivo-transformador
 * Seguindo os princípios SOLID:
 * - Single Responsibility: apenas gerencia vínculos
 * - Open/Closed: extensível via interfaces
 * - Dependency Inversion: depende de abstrações (docClient)
 * 
 * REGRAS DE NEGÓCIO:
 * - Partition Key: signature (assinatura do transformador)
 * - Cada transformador (signature) só pode ter UM dispositivo vinculado
 * - Cada dispositivo (id) só pode estar vinculado a UM transformador
 * - Para substituição, deleta-se pelo signature e cria-se novo registro
 */

import { 
  PutCommand, 
  DeleteCommand, 
  ScanCommand, 
  GetCommand 
} from '@aws-sdk/lib-dynamodb';
import { docClient, TABLES } from '../database/dynamodb';
import { isMockMode } from '@/lib/runtime/mode';
import {
  mockCheckConflicts,
  mockDeleteByDeviceId,
  mockDeleteBySignature,
  mockFindByDeviceId,
  mockFindBySignature,
  mockListLinks,
  mockUpsertLink,
} from '@/lib/mocks';
import { 
  TransformerLink, 
  CreateLinkRequestDTO, 
  ConflictCheckResult,
  LinkResponseDTO 
} from '../types';

export class TransformerLinkService {
  private readonly tableName = TABLES.TRANSFORMERS;

  /**
   * Lista todos os vínculos cadastrados
   */
  async listAll(): Promise<TransformerLink[]> {
    const command = new ScanCommand({
      TableName: this.tableName,
    });

    const response = await docClient.send(command);
    return (response.Items || []) as TransformerLink[];
  }

  /**
   * Busca um vínculo pela assinatura do transformador (partition key)
   */
  async findBySignature(signature: string): Promise<TransformerLink | null> {
    const command = new GetCommand({
      TableName: this.tableName,
      Key: { signature },
    });

    const response = await docClient.send(command);
    return response.Item ? (response.Item as TransformerLink) : null;
  }

  /**
   * Busca vínculos pelo ID do dispositivo
   * Como o ID não é a partition key, usamos Scan com filtro
   * Nota: 'id' é uma palavra reservada no DynamoDB, usamos ExpressionAttributeNames
   */
  async findByDeviceId(deviceId: string): Promise<TransformerLink | null> {
    const command = new ScanCommand({
      TableName: this.tableName,
      FilterExpression: '#deviceId = :deviceId',
      ExpressionAttributeNames: {
        '#deviceId': 'id',
      },
      ExpressionAttributeValues: {
        ':deviceId': deviceId,
      },
    });

    const response = await docClient.send(command);
    const items = response.Items || [];
    return items.length > 0 ? (items[0] as TransformerLink) : null;
  }

  /**
   * Verifica conflitos antes de criar/atualizar um vínculo
   * Retorna informações sobre conflitos existentes para confirmação do usuário
   * 
   * Conflitos possíveis:
   * 1. O transformador (signature) já está vinculado a outro dispositivo
   * 2. O dispositivo (id) já está vinculado a outro transformador
   */
  async checkConflicts(
    id?: string, 
    signature?: string
  ): Promise<ConflictCheckResult> {
    const result: ConflictCheckResult = {
      hasConflict: false,
    };

    // Buscar transformador pela signature (partition key)
    const existingBySignature = signature 
      ? await this.findBySignature(signature) 
      : null;

    // Buscar se o dispositivo já está vinculado a outro transformador
    const existingByDeviceId = id 
      ? await this.findByDeviceId(id) 
      : null;

    // Conflito por assinatura: transformador já vinculado a outro dispositivo
    if (existingBySignature && existingBySignature.id !== id) {
      result.hasConflict = true;
      result.existingSignature = {
        id: existingBySignature.id,
        signature: existingBySignature.signature,
        registeredAt: existingBySignature.registeredAt,
      };
      result.conflictType = 'signature';
    }

    // Conflito por ID: dispositivo já vinculado a outro transformador
    if (existingByDeviceId && existingByDeviceId.signature !== signature) {
      result.hasConflict = true;
      result.existingDevice = {
        id: existingByDeviceId.id,
        signature: existingByDeviceId.signature,
        registeredAt: existingByDeviceId.registeredAt,
      };
      result.conflictType = result.conflictType === 'signature' ? 'both' : 'device';
    }

    // Gerar mensagem descritiva
    if (result.hasConflict) {
      result.message = this.generateConflictMessage(result);
    }

    return result;
  }

  /**
   * Gera mensagem amigável sobre o conflito
   */
  private generateConflictMessage(result: ConflictCheckResult): string {
    const messages: string[] = [];

    if (result.existingSignature) {
      messages.push(
        `O transformador "${result.existingSignature.signature}" já está vinculado ao dispositivo "${result.existingSignature.id}".`
      );
    }

    if (result.existingDevice) {
      messages.push(
        `O dispositivo "${result.existingDevice.id}" já está vinculado ao transformador "${result.existingDevice.signature}".`
      );
    }

    return messages.join(' ');
  }

  /**
   * Cria ou atualiza um vínculo (upsert)
   * @param dto Dados do vínculo
   * @param forceUpdate Se true, ignora verificações de conflito e substitui
   * 
   * LÓGICA:
   * - Se forceUpdate=true: deleta registros conflitantes e cria novo
   * - Se forceUpdate=false: lança erro se houver conflito
   */
  async upsert(
    dto: CreateLinkRequestDTO, 
    forceUpdate: boolean = false
  ): Promise<LinkResponseDTO> {
    console.log('[upsert] Iniciando com dto:', JSON.stringify(dto));
    console.log('[upsert] forceUpdate:', forceUpdate);

    // Verificar existência do registro atual pelo signature (partition key)
    const existingBySignature = await this.findBySignature(dto.signature);
    console.log('[upsert] existingBySignature:', JSON.stringify(existingBySignature));
    
    // Verificar se o dispositivo já está vinculado a outro transformador
    const existingByDeviceId = await this.findByDeviceId(dto.id);
    console.log('[upsert] existingByDeviceId:', JSON.stringify(existingByDeviceId));
    
    // Determinar se é update do mesmo registro (mesmo signature E mesmo id)
    const isUpdate = existingBySignature !== null && existingBySignature.id === dto.id;
    console.log('[upsert] isUpdate:', isUpdate);

    // Se não é uma atualização forçada, verificar conflitos
    if (!forceUpdate && !isUpdate) {
      // Verificar conflito: transformador já tem outro dispositivo
      if (existingBySignature !== null && existingBySignature.id !== dto.id) {
        const conflicts: ConflictCheckResult = {
          hasConflict: true,
          conflictType: 'signature',
          existingSignature: {
            id: existingBySignature.id,
            signature: existingBySignature.signature,
            registeredAt: existingBySignature.registeredAt,
          },
          message: `O transformador "${existingBySignature.signature}" já está vinculado ao dispositivo "${existingBySignature.id}".`,
        };
        throw new ConflictError(conflicts);
      }
      
      // Verificar conflito: dispositivo já está vinculado a outro transformador
      if (existingByDeviceId !== null && existingByDeviceId.signature !== dto.signature) {
        const conflicts: ConflictCheckResult = {
          hasConflict: true,
          conflictType: 'device',
          existingDevice: {
            id: existingByDeviceId.id,
            signature: existingByDeviceId.signature,
            registeredAt: existingByDeviceId.registeredAt,
          },
          message: `O dispositivo "${existingByDeviceId.id}" já está vinculado ao transformador "${existingByDeviceId.signature}".`,
        };
        throw new ConflictError(conflicts);
      }
    }

    // Se forceUpdate, precisamos limpar registros conflitantes
    if (forceUpdate) {
      // Se o dispositivo está vinculado a outro transformador, deletar esse vínculo
      if (existingByDeviceId !== null && existingByDeviceId.signature !== dto.signature) {
        console.log('[upsert] Deletando vínculo antigo do dispositivo:', existingByDeviceId.signature);
        await this.deleteBySignature(existingByDeviceId.signature);
      }
      // Se o transformador já tem outro dispositivo, o novo registro vai sobrescrever
      // (PutCommand com mesma partition key sobrescreve)
    }

    const now = new Date().toISOString();

    // Manter registeredAt original apenas se for update do mesmo registro
    const registeredAt = isUpdate && existingBySignature 
      ? existingBySignature.registeredAt 
      : now;

    const item: TransformerLink = {
      id: dto.id,
      signature: dto.signature,
      registeredAt,
      updatedAt: now,
      address: dto.address,
      location: dto.location,
    };

    console.log('[upsert] Salvando item:', JSON.stringify(item));

    const command = new PutCommand({
      TableName: this.tableName,
      Item: item,
    });

    await docClient.send(command);
    console.log('[upsert] Item salvo com sucesso');

    return {
      id: item.id,
      signature: item.signature,
      registeredAt: item.registeredAt,
      updatedAt: item.updatedAt,
      isUpdate: isUpdate || forceUpdate,
    };
  }

  /**
   * Remove um vínculo pela assinatura do transformador (partition key)
   */
  async deleteBySignature(signature: string): Promise<void> {
    const command = new DeleteCommand({
      TableName: this.tableName,
      Key: { signature },
    });

    await docClient.send(command);
  }

  /**
   * Remove um vínculo pelo ID do dispositivo
   * Primeiro busca o signature associado, depois deleta
   */
  async deleteByDeviceId(id: string): Promise<boolean> {
    const existing = await this.findByDeviceId(id);
    if (!existing) {
      return false;
    }
    
    await this.deleteBySignature(existing.signature);
    return true;
  }
}

/**
 * Erro customizado para conflitos
 */
export class ConflictError extends Error {
  public readonly conflicts: ConflictCheckResult;

  constructor(conflicts: ConflictCheckResult) {
    super(conflicts.message || 'Conflito detectado');
    this.name = 'ConflictError';
    this.conflicts = conflicts;
  }
}

class MockTransformerLinkService {
  async listAll(): Promise<TransformerLink[]> {
    return mockListLinks();
  }

  async findBySignature(signature: string): Promise<TransformerLink | null> {
    return mockFindBySignature(signature);
  }

  async findByDeviceId(deviceId: string): Promise<TransformerLink | null> {
    return mockFindByDeviceId(deviceId);
  }

  async checkConflicts(id?: string, signature?: string): Promise<ConflictCheckResult> {
    return mockCheckConflicts(id, signature);
  }

  async upsert(dto: CreateLinkRequestDTO, forceUpdate: boolean = false): Promise<LinkResponseDTO> {
    try {
      return mockUpsertLink(dto, forceUpdate);
    } catch (error) {
      const maybe = error as unknown as { name?: string; conflicts?: ConflictCheckResult };
      if (maybe?.name === 'ConflictError' && maybe.conflicts) {
        throw new ConflictError(maybe.conflicts);
      }
      throw error;
    }
  }

  async deleteBySignature(signature: string): Promise<void> {
    mockDeleteBySignature(signature);
  }

  async deleteByDeviceId(id: string): Promise<boolean> {
    return mockDeleteByDeviceId(id);
  }
}

// Instância singleton do serviço (DynamoDB ou Mock)
export const transformerLinkService = isMockMode()
  ? (new MockTransformerLinkService() as unknown as TransformerLinkService)
  : new TransformerLinkService();
