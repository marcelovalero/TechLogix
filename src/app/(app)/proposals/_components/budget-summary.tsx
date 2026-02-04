'use client';

import type { Budget } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Scale, List, Square } from 'lucide-react';

interface BudgetSummaryProps {
  budget: Budget;
}

const COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
  'hsl(30, 70%, 50%)',
  'hsl(150, 70%, 40%)',
];

interface SummaryCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
}

const SummaryCard = ({ title, value, icon: Icon }: SummaryCardProps) => (
  <Card className="bg-card/50">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
    </CardContent>
  </Card>
);

export function BudgetSummary({ budget }: BudgetSummaryProps) {
  const summaryData = React.useMemo(() => {
    const categoryTotals = budget.items.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = 0;
      }
      acc[item.category] += item.totalPrice;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(categoryTotals).map(([name, value]) => ({
      name,
      value,
    }));
  }, [budget.items]);
  
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  const costPerSqm = budget.area && budget.total > 0 ? budget.total / budget.area : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 space-y-6">
        <Card className="bg-gradient-to-br from-primary/20 to-card">
          <CardHeader>
            <CardTitle>Valor Total da Obra</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-primary">{formatCurrency(budget.total)}</p>
          </CardContent>
        </Card>
        
        <div className="space-y-4">
            {costPerSqm > 0 && (
                <SummaryCard title="Custo por m²" value={formatCurrency(costPerSqm)} icon={Scale} />
            )}
            <SummaryCard title="Nº de Itens" value={budget.items.length.toString()} icon={List} />
            {budget.area && (
                <SummaryCard title="Área Total" value={`${budget.area} m²`} icon={Square} />
            )}
        </div>

      </div>
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Distribuição de Custos por Categoria</CardTitle>
            <CardDescription>Análise percentual dos custos do orçamento.</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <PieChart>
                <Pie
                  data={summaryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={120}
                  innerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  nameKey="name"
                  paddingAngle={5}
                  label={({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
                    const radius = innerRadius + (outerRadius - innerRadius) * 1.2;
                    const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
                    const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));
                    return (
                      <text x={x} y={y} fill="hsl(var(--foreground))" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" fontSize="12">
                        {`${(percent * 100).toFixed(0)}%`}
                      </text>
                    );
                  }}
                >
                  {summaryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                    formatter={(value: number) => [formatCurrency(value), "Valor"]}
                    contentStyle={{
                        backgroundColor: 'hsl(var(--background))',
                        borderColor: 'hsl(var(--border))',
                    }}
                />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
