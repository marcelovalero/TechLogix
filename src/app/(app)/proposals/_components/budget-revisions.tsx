'use client';

import type { Budget } from '@/lib/types';

interface BudgetRevisionsProps {
  budget: Budget;
}

export function BudgetRevisions({ budget }: BudgetRevisionsProps) {
  return (
    <div className="text-center text-muted-foreground py-10">
      <p>O histórico de versões e alterações do orçamento aparecerá aqui.</p>
      <p className="text-sm mt-2">Versão atual: <span className="font-bold text-primary">{budget.version}</span></p>
    </div>
  );
}
