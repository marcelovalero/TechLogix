'use client';

import * as React from 'react';
import type { Budget, BudgetStatus } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { CardDescription, CardTitle } from '@/components/ui/card';

interface BudgetDetailsProps {
  budget: Budget;
}

const statusClasses: Record<BudgetStatus, string> = {
  'Em Estudo': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'Revisado': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  'Fechado': 'bg-green-500/20 text-green-500 border-green-500/30',
};

const Stepper = ({ status }: { status: BudgetStatus }) => {
  const steps: BudgetStatus[] = ['Em Estudo', 'Revisado', 'Fechado'];
  const currentIndex = steps.indexOf(status);

  return (
    <div className="flex items-center w-full">
      {steps.map((step, index) => (
        <React.Fragment key={step}>
          <div className="flex flex-col items-center">
            <div
              className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center transition-colors',
                index <= currentIndex ? 'bg-primary' : 'bg-muted'
              )}
            >
              <div className="w-3 h-3 rounded-full bg-primary-foreground" />
            </div>
            <p
              className={cn(
                'text-xs mt-1 transition-colors',
                index <= currentIndex ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              {step}
            </p>
          </div>
          {index < steps.length - 1 && (
            <div
              className={cn(
                'flex-1 h-0.5 transition-colors',
                index < currentIndex ? 'bg-primary' : 'bg-muted'
              )}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export function BudgetDetails({ budget }: BudgetDetailsProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <CardTitle>{budget.projectType}</CardTitle>
        <CardDescription>
          {budget.clients.join(', ')} • Arquiteto: {budget.architect}
        </CardDescription>
      </div>

      <div className="space-y-3">
        <h4 className="font-semibold text-muted-foreground">Status do Orçamento</h4>
        <Stepper status={budget.status} />
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <h4 className="font-semibold text-muted-foreground">Endereço</h4>
          <p>{budget.address}</p>
        </div>
        <div>
          <h4 className="font-semibold text-muted-foreground">Área</h4>
          <p>{budget.area} m²</p>
        </div>
      </div>
    </div>
  );
}
