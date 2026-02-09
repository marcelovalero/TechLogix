'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { StatCard } from '@/components/stat-card';
import { Wallet, TrendingUp, TrendingDown, Landmark } from 'lucide-react';
import { CashFlowChart } from './_components/cash-flow-chart';
import { ProjectProfitabilityTable } from './_components/project-profitability-table';
import { CostBreakdownChart } from './_components/cost-breakdown-chart';
import { AccountsSummaryTable } from './_components/accounts-summary-table';
import { financeService } from '@/services/financeService';
import type { FinancialProject, CashFlowData, CostCategory, AccountEntry } from '@/lib/types';

export default function FinancialPage() {
    const [summary, setSummary] = React.useState<{ totalRevenue: number; totalActualCost: number; totalProfit: number; projects: FinancialProject[] } | null>(null);
    const [cashFlow, setCashFlow] = React.useState<CashFlowData[]>([]);
    const [costCategories, setCostCategories] = React.useState<CostCategory[]>([]);
    const [accountEntries, setAccountEntries] = React.useState<AccountEntry[]>([]);

    React.useEffect(() => {
        const summaryData = financeService.getFinancialSummary();
        const cashFlowData = financeService.getCashFlow();
        const costCategoriesData = financeService.getCostCategories();
        const accountEntriesData = financeService.getAccountEntries();
        
        setSummary(summaryData);
        setCashFlow(cashFlowData);
        setCostCategories(costCategoriesData);
        setAccountEntries(accountEntriesData);
    }, []);

    const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Gestão Financeira" navId="financial" />
      
      {summary && (
        <>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard
                title="Receita Total"
                value={formatCurrency(summary.totalRevenue)}
                icon={TrendingUp}
                description="Soma das receitas de todos os projetos."
                />
                <StatCard
                title="Custo Total"
                value={formatCurrency(summary.totalActualCost)}
                icon={TrendingDown}
                description="Soma dos custos de todos os projetos."
                />
                <StatCard
                title="Lucro Líquido"
                value={formatCurrency(summary.totalProfit)}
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
                <CashFlowChart data={cashFlow} />
                <CostBreakdownChart data={costCategories} />
            </div>

            <ProjectProfitabilityTable data={summary.projects} />
            <AccountsSummaryTable data={accountEntries} />
        </>
      )}
      
    </div>
  );
}
