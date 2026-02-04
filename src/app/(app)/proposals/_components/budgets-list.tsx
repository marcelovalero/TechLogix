'use client';

import * as React from 'react';
import type { Budget, BudgetStatus } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

interface BudgetsListProps {
  budgets: Budget[];
  selectedBudget: Budget | null;
  onSelectBudget: (budget: Budget) => void;
}

const statusClasses: Record<BudgetStatus, string> = {
  'Em Estudo': 'border-blue-500/50 hover:border-blue-500/80',
  'Revisado': 'border-yellow-500/50 hover:border-yellow-500/80',
  'Fechado': 'border-green-500/50 hover:border-green-500/80',
};

const selectedStatusClasses: Record<BudgetStatus, string> = {
  'Em Estudo': 'border-blue-500 bg-blue-500/10',
  'Revisado': 'border-yellow-500 bg-yellow-500/10',
  'Fechado': 'border-green-500 bg-green-500/10',
};

export function BudgetsList({ budgets, selectedBudget, onSelectBudget }: BudgetsListProps) {
  return (
    <Card>
      <div className="p-4 border-b">
        <h3 className="font-semibold text-lg">Orçamentos</h3>
      </div>
      <ScrollArea className="h-[calc(100vh-20rem)]">
        <CardContent className="p-2">
            <div className="space-y-2">
                {budgets.map((budget) => (
                    <div
                        key={budget.id}
                        onClick={() => onSelectBudget(budget)}
                        className={cn(
                            'p-3 rounded-lg cursor-pointer border-l-4 transition-colors',
                            statusClasses[budget.status],
                            selectedBudget?.id === budget.id ? selectedStatusClasses[budget.status] : 'bg-card'
                        )}
                    >
                        <div className="flex justify-between items-start">
                            <p className="font-semibold text-sm truncate pr-2">{budget.projectName}</p>
                            <Badge variant="outline">{budget.version}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{budget.clients.join(', ')}</p>
                    </div>
                ))}
            </div>
        </CardContent>
      </ScrollArea>
    </Card>
  );
}
