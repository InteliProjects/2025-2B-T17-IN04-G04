/**
 * API Route: Gerenciamento de Vínculos Dispositivo-Transformador
 * 
 * Endpoints:
 * - GET: Lista todos os vínculos
 * - POST: Cria ou atualiza um vínculo (com verificação de conflitos)
 * - DELETE: Remove um vínculo
 * 
 * Refatorado seguindo Clean Code e SOLID
 */

import { NextRequest, NextResponse } from 'next/server';
import { 
  transformerLinkService, 
  ConflictError 
} from '@/lib/services/transformer-link.service';
import { 
  validateCreateLinkDTO, 
  sanitizeCreateLinkDTO 
} from '@/lib/validators';
import { 
  ApiResponse, 
  CreateLinkRequestDTO, 
  LinkResponseDTO, 
  ListLinksResponseDTO 
} from '@/lib/types';

/**
 * GET - Lista todos os vínculos cadastrados
 */
export async function GET() {
  try {
    const links = await transformerLinkService.listAll();

    return NextResponse.json<ListLinksResponseDTO>({
      success: true,
      links: links.map(link => ({
        id: link.id,
        signature: link.signature,
        registeredAt: link.registeredAt,
        updatedAt: link.updatedAt,
        address: link.address,
        location: link.location,
      })),
      total: links.length,
    });
  } catch (error) {
    console.error('Erro ao listar vínculos:', error);
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Falha ao listar vínculos',
        details: error instanceof Error ? error.message : 'Erro desconhecido',
      },
      { status: 500 }
    );
  }
}

/**
 * POST - Cria ou atualiza um vínculo
 * 
 * Body esperado:
 * {
 *   id: string,           // ID do dispositivo IoT (obrigatório)
 *   signature: string,    // Assinatura do transformador (obrigatório)
 *   address?: string,     // Endereço (opcional)
 *   location?: { lat, lng, address? }, // Localização (opcional)
 *   forceUpdate?: boolean // Se true, ignora verificações de conflito
 * }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log('[POST /api/transformers/link] Body recebido:', JSON.stringify(body));

    // Validar entrada
    const validation = validateCreateLinkDTO(body);
    if (!validation.isValid) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Validação falhou',
          details: validation.errors.join('; '),
        },
        { status: 400 }
      );
    }

    // Sanitizar entrada
    const dto = sanitizeCreateLinkDTO(body as CreateLinkRequestDTO);
    const forceUpdate = body.forceUpdate === true;
    
    console.log('[POST /api/transformers/link] DTO sanitizado:', JSON.stringify(dto));
    console.log('[POST /api/transformers/link] forceUpdate:', forceUpdate);

    // Executar upsert
    const result = await transformerLinkService.upsert(dto, forceUpdate);

    return NextResponse.json<ApiResponse<LinkResponseDTO>>({
      success: true,
      data: result,
      message: result.isUpdate
        ? 'Vínculo atualizado com sucesso'
        : 'Dispositivo vinculado com sucesso',
    });
  } catch (error) {
    // Tratamento específico para conflitos
    if (error instanceof ConflictError) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Conflito detectado',
          details: error.conflicts.message,
          data: error.conflicts,
        },
        { status: 409 } // HTTP 409 Conflict
      );
    }

    console.error('Erro ao criar/atualizar vínculo:', error);
    console.error('Stack:', error instanceof Error ? error.stack : 'N/A');
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Falha ao processar vínculo',
        details: error instanceof Error ? error.message : 'Erro desconhecido',
      },
      { status: 500 }
    );
  }
}

/**
 * DELETE - Remove um vínculo
 * 
 * Query params (usar um dos dois):
 * - signature: string (assinatura do transformador - partition key)
 * - id: string (ID do dispositivo IoT - busca e deleta)
 */
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const signature = searchParams.get('signature');
    const id = searchParams.get('id');

    if ((!signature || !signature.trim()) && (!id || !id.trim())) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Campo obrigatório: signature (assinatura do transformador) ou id (dispositivo IoT)',
        },
        { status: 400 }
      );
    }

    // Prioridade para signature (partition key)
    if (signature && signature.trim()) {
      const existing = await transformerLinkService.findBySignature(signature.trim());
      if (!existing) {
        return NextResponse.json<ApiResponse>(
          {
            success: false,
            error: 'Vínculo não encontrado para esta assinatura',
          },
          { status: 404 }
        );
      }

      await transformerLinkService.deleteBySignature(signature.trim());

      return NextResponse.json<ApiResponse>({
        success: true,
        message: 'Vínculo removido com sucesso',
        data: { signature, id: existing.id },
      });
    }

    // Fallback para busca por ID do dispositivo
    if (id && id.trim()) {
      const deleted = await transformerLinkService.deleteByDeviceId(id.trim());
      if (!deleted) {
        return NextResponse.json<ApiResponse>(
          {
            success: false,
            error: 'Vínculo não encontrado para este dispositivo',
          },
          { status: 404 }
        );
      }

      return NextResponse.json<ApiResponse>({
        success: true,
        message: 'Vínculo removido com sucesso',
        data: { id },
      });
    }

    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Parâmetro inválido',
      },
      { status: 400 }
    );
  } catch (error) {
    console.error('Erro ao remover vínculo:', error);
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Falha ao remover vínculo',
        details: error instanceof Error ? error.message : 'Erro desconhecido',
      },
      { status: 500 }
    );
  }
}
