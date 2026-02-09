'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { StatCard } from '@/components/stat-card';
import { Wallet, TrendingUp, Percent, Building } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { financeService } from '@/services/financeService';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

export default function FinancialPage() {
    const [period, setPeriod] = React.useState({ start: 'Jan', end: 'Jun' });
    const [data, setData] = React.useState<ReturnType<typeof financeService.getFilteredSummary> | null>(null);

    // Get all possible months for the filter dropdowns from the full dataset
    const allMonths = React.useMemo(() => {
        const fullData = financeService.getFilteredSummary();
        return fullData.cashFlow.map(d => d.month);
    }, []);

    React.useEffect(() => {
        const financialData = financeService.getFilteredSummary(period.start, period.end);
        setData(financialData);
    }, [period]);

    if (!data) {
        return (
            <div className="flex flex-col gap-6">
                <PageHeader title="Gestão Financeira" navId="financial" />
                <div>Carregando...</div>
            </div>
        );
    }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Saúde Financeira Geral" navId="financial">
        <div className="flex items-center gap-2 text-sm">
            <Select value={period.start} onValueChange={(value) => setPeriod(p => ({ ...p, start: value }))}>
                <SelectTrigger className="w-[120px]"><SelectValue placeholder="Início" /></SelectTrigger>
                <SelectContent>
                    {allMonths.map(m => <SelectItem key={`start-${m}`} value={m}>{m}/26</SelectItem>)}
                </SelectContent>
            </Select>
            <span className="text-muted-foreground">até</span>
            <Select value={period.end} onValueChange={(value) => setPeriod(p => ({ ...p, end: value }))}>
                <SelectTrigger className="w-[120px]"><SelectValue placeholder="Fim" /></SelectTrigger>
                <SelectContent>
                     {allMonths.map(m => <SelectItem key={`end-${m}`} value={m}>{m}/26</SelectItem>)}
                </SelectContent>
            </Select>
        </div>
      </PageHeader>
      
        <>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Lucro Real (Total)"
                    value={formatCurrency(data.kpis.totalProfit)}
                    icon={Wallet}
                    description="Receita total menos custo total de todos os projetos."
                />
                <StatCard
                    title="Margem Média Geral"
                    value={`${data.kpis.avgMargin.toFixed(1)}%`}
                    icon={Percent}
                    description="Média da margem de lucro em todos os projetos."
                />
                <StatCard
                    title="Retorno Sobre Investimento (ROI)"
                    value={`${data.kpis.roi.toFixed(1)}%`}
                    icon={TrendingUp}
                    description="Eficiência do capital investido nos projetos."
                />
                 <StatCard
                    title="Projetos Ativos"
                    value={data.projects.length.toString()}
                    icon={Building}
                    description="Total de projetos com dados financeiros."
                />
            </div>

            <Card className="h-[400px]">
                <CardContent className="p-6 h-full">
                    <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.cashFlow}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                        <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => formatCurrency(value as number)} />
                        <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', borderRadius: '8px', borderColor: 'hsl(var(--border))' }} formatter={(value: number) => [formatCurrency(value), 'Valor']} />
                        <Legend />
                        <Bar dataKey="revenue" name="Receitas" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="costs" name="Custos" fill="hsl(var(--chart-5))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </>
      
    </div>
  );
}
