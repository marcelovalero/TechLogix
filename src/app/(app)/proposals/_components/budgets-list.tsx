'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Budget, BudgetStatus } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface BudgetsListProps {
  budgets: Budget[];
  onSelectBudget: (budget: Budget) => void;
}

const statusColors: Record<BudgetStatus, string> = {
  'Em Estudo': 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
  'Fechado': 'bg-green-500/10 text-green-400 border-green-500/30',
  'Revisado': 'bg-blue-500/10 text-blue-400 border-blue-500/30',
};

export function BudgetsList({ budgets, onSelectBudget }: BudgetsListProps) {
  const sortedBudgets = [...budgets].sort((a, b) => a.projectName.localeCompare(b.projectName));
  
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {sortedBudgets.map((budget) => (
        <Card key={budget.id} className="flex flex-col hover:border-primary/50 transition-colors">
          <CardHeader>
            <div className="flex justify-between items-start">
              <CardTitle>{budget.projectName}</CardTitle>
              <Badge className={cn(statusColors[budget.status])}>{budget.status}</Badge>
            </div>
            <CardDescription>{budget.projectType}</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow space-y-2 text-sm text-muted-foreground">
            <p><strong>Cliente:</strong> {budget.clients.join(', ')}</p>
            <p><strong>Versão:</strong> {budget.version}</p>
            <p><strong>Última Revisão:</strong> {budget.revisionDate}</p>
          </CardContent>
          <CardFooter className="flex justify-between items-end">
             <div>
                <p className="text-xs text-muted-foreground">Valor Total</p>
                <p className="text-2xl font-bold text-primary">
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(budget.total)}
                </p>
            </div>
            <Button onClick={() => onSelectBudget(budget)}>Ver Detalhes</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
