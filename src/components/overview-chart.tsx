'use client';

import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const data = [
  { name: '30/12', "Valor Gasto": 15000, Leads: 22000 },
  { name: '01/01', "Valor Gasto": 18000, Leads: 25000 },
  { name: '03/01', "Valor Gasto": 22000, Leads: 28000 },
  { name: '05/01', "Valor Gasto": 35000, Leads: 40000 },
  { name: '07/01', "Valor Gasto": 48000, Leads: 52000 },
  { name: '09/01', "Valor Gasto": 45000, Leads: 49000 },
  { name: '11/01', "Valor Gasto": 40000, Leads: 43000 },
  { name: '13/01', "Valor Gasto": 35000, Leads: 38000 },
  { name: '15/01', "Valor Gasto": 32000, Leads: 34000 },
  { name: '17/01', "Valor Gasto": 30000, Leads: 31000 },
];

export function OverviewChart() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Evolução Diária</CardTitle>
          <CardDescription>Valor gasto vs. leads no período.</CardDescription>
        </div>
        <div className="flex items-center space-x-2">
            <Switch id="media-movel" />
            <Label htmlFor="media-movel">Média móvel 7d</Label>
        </div>
      </CardHeader>
      <CardContent className="pl-2">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorValorGasto" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0}/>
              </linearGradient>
               <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis
              dataKey="name"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value/1000}k`}
              domain={[0, 60000]}
            />
            <Tooltip
                contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                    borderRadius: 'var(--radius)',
                }}
                formatter={(value: number, name: string) => {
                    if (name === "Valor Gasto") {
                        return [`R$ ${value.toLocaleString('pt-BR')}`, name];
                    }
                    return [value.toLocaleString('pt-BR'), name];
                }}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              iconType="plainline"
              wrapperStyle={{ color: 'hsl(var(--foreground))' }}
            />
            <Area
              type="monotone"
              dataKey="Valor Gasto"
              stroke="hsl(var(--chart-1))"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorValorGasto)"
            />
             <Area
              type="monotone"
              dataKey="Leads"
              stroke="hsl(var(--chart-2))"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorLeads)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
