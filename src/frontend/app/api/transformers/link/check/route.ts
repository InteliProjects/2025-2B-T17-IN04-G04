/**
 * API Route: Verificação de Conflitos
 * Endpoint para verificar conflitos antes de criar/atualizar um vínculo
 * Permite ao frontend mostrar confirmação ao usuário
 */

import { NextRequest, NextResponse } from 'next/server';
import { transformerLinkService } from '@/lib/services/transformer-link.service';
import { validateCheckConflictDTO } from '@/lib/validators';
import { ApiResponse, ConflictCheckResult } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validar entrada
    const validation = validateCheckConflictDTO(body);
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

    const { id, signature } = body;

    // Verificar conflitos
    const conflicts = await transformerLinkService.checkConflicts(id, signature);

    return NextResponse.json<ApiResponse<ConflictCheckResult>>({
      success: true,
      data: conflicts,
    });
  } catch (error) {
    console.error('Erro ao verificar conflitos:', error);
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Falha ao verificar conflitos',
        details: error instanceof Error ? error.message : 'Erro desconhecido',
      },
      { status: 500 }
    );
  }
}
