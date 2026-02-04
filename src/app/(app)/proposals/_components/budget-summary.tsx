'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatCard } from '@/components/stat-card';
import type { Budget } from '@/lib/types';
import { DollarSign, Percent, Hand, Building, User } from 'lucide-react';

interface BudgetSummaryProps {
  budget: Budget;
}

export function BudgetSummary({ budget }: BudgetSummaryProps) {
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  const bdiValue = budget.items.reduce((acc, item) => {
      // Assuming a simplified BDI calculation for now
      return acc + (item.totalPrice * 0.25); // Placeholder 25% BDI
  }, 0);
  
  const indirectCosts = 5000; // Placeholder
  const totalCost = budget.total + bdiValue + indirectCosts;

  return (
     <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard 
            title="Custo Direto"
            value={formatCurrency(budget.total)}
            icon={DollarSign}
            description="Soma de todos os itens do orçamento."
        />
         <StatCard 
            title="BDI (25%)"
            value={formatCurrency(bdiValue)}
            icon={Percent}
            description="Benefícios e Despesas Indiretas."
        />
        <StatCard 
            title="Custos Indiretos"
            value={formatCurrency(indirectCosts)}
            icon={Building}
            description="Administração, taxas, etc."
        />
         <StatCard 
            title="Valor Total da Proposta"
            value={formatCurrency(totalCost)}
            icon={Hand}
            description="Valor final a ser apresentado."
        />
     </div>
  );
}
