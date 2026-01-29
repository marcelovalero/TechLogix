'use client';

import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const data = [
  { week: 'S-4', ISP: 75 },
  { week: 'S-3', ISP: 78 },
  { week: 'S-2', ISP: 72 },
  { week: 'S-1', ISP: 68 },
  { week: 'Atual', ISP: 65 },
];

export function ProjectHealthTrendChart() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Tendência de Saúde dos Projetos (ISP)</CardTitle>
        <CardDescription>Evolução do Índice de Saúde do Projeto médio nas últimas 5 semanas.</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis
              dataKey="week"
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
              domain={[0, 100]}
            />
            <Tooltip
                contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="ISP"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
