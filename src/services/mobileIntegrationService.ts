// src/services/mobileIntegrationService.ts
import type { MobileSubmission } from '@/lib/types';

export const mobileIntegrationService = {
  processSubmission: (data: MobileSubmission) => {
    // 1. Validação de Integridade
    if (data.type !== 'FVS_OBRA') {
        throw new Error("Rota de dados incorreta. Esperava-se 'FVS_OBRA'.");
    }

    // 2. Cálculo de Índice de Conformidade (IC)
    const applicableItems = data.items.filter(i => i.result !== 'NA');
    const totalItems = applicableItems.length;
    if (totalItems === 0) {
        return {
            success: true,
            syncId: `sync_${Date.now()}`,
            ic: "100.00",
            status: 'APROVADO',
            requiresAction: false
        };
    }

    const conformingItems = applicableItems.filter(i => i.result === 'CONFORME').length;
    const ic = (conformingItems / totalItems) * 100;

    // 3. Atualização de Status da Tarefa
    return {
      success: true,
      syncId: `sync_${Date.now()}`,
      ic: ic.toFixed(2),
      status: ic === 100 ? 'APROVADO' : 'PENDENTE_CORRECAO',
      requiresAction: ic < 100
    };
  }
};
