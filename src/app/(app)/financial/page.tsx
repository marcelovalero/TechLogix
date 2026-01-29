'use client';

import { PageHeader } from '@/components/page-header';
import { StatCard } from '@/components/stat-card';
import { Wallet, TrendingUp, TrendingDown, Landmark } from 'lucide-react';
import { CashFlowChart } from './_components/cash-flow-chart';
import { ProjectProfitabilityTable } from './_components/project-profitability-table';
import { CostBreakdownChart } from './_components/cost-breakdown-chart';
import { AccountsSummaryTable } from './_components/accounts-summary-table';
import { financialProjects, cashFlowData, costCategories, accountEntries } from '@/lib/data';

export default function FinancialPage() {
    const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

    const totalRevenue = financialProjects.reduce((acc, p) => acc + p.totalRevenue, 0);
    const totalCost = financialProjects.reduce((acc, p) => acc + p.actualCost, 0);
    const netProfit = totalRevenue - totalCost;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Gestão Financeira" navId="financial" />
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Receita Total"
          value={formatCurrency(totalRevenue)}
          icon={TrendingUp}
          description="Soma das receitas de todos os projetos."
        />
        <StatCard
          title="Custo Total"
          value={formatCurrency(totalCost)}
          icon={TrendingDown}
          description="Soma dos custos de todos os projetos."
        />
        <StatCard
          title="Lucro Líquido"
          value={formatCurrency(netProfit)}
          icon={Wallet}
          description="Receita total menos custo total."
        />
         <StatCard
          title="Caixa (Simulado)"
          value={formatCurrency(1250345.80)}
          icon={Landmark}
          description="Saldo atual em contas."
        />
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CashFlowChart data={cashFlowData} />
        <CostBreakdownChart data={costCategories} />
      </div>

      <ProjectProfitabilityTable data={financialProjects} />
      <AccountsSummaryTable data={accountEntries} />
      
    </div>
  );
}
