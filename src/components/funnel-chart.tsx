'use client';

import { Funnel, FunnelChart, LabelList, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const data = [
  { value: 105500000, name: 'Impressões', fill: 'hsl(var(--chart-1))' },
  { value: 77000000, name: 'Alcance', fill: 'hsl(var(--chart-2))' },
  { value: 759100, name: 'Cliques', fill: 'hsl(var(--chart-3))' },
  { value: 70700, name: 'Conversões', fill: 'hsl(var(--chart-4))' },
];

export function FunnelChartComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Funil de Conversão</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <FunnelChart>
            <Tooltip 
              contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  borderColor: 'hsl(var(--border))',
              }}
              formatter={(value: number) => value.toLocaleString('pt-BR')}
            />
            <Funnel dataKey="value" data={data} isAnimationActive>
              <LabelList 
                position="right" 
                fill="hsl(var(--foreground))"
                stroke="none" 
                dataKey="name" 
                />
              <LabelList 
                position="center" 
                fill="#fff" 
                stroke="none"
                formatter={(value: number) => new Intl.NumberFormat('en', { notation: 'compact' }).format(value)}
              />
            </Funnel>
          </FunnelChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
