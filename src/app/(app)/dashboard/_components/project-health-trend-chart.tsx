'use client';

import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

// Mock data for Planned vs. Actual progress curve (S-Curve)
const data = [
  { week: 'S-4', planned: 10, actual: 8 },
  { week: 'S-3', planned: 25, actual: 22 },
  { week: 'S-2', planned: 50, actual: 45 },
  { week: 'S-1', planned: 75, actual: 68 },
  { week: 'Atual', planned: 90, actual: 85 },
];

export function ScheduleEvolutionChart() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Evolução do Cronograma (Curva S)</CardTitle>
        <CardDescription>Acompanhamento do progresso planejado versus o realizado ao longo das semanas.</CardDescription>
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
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip
                contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                }}
                formatter={(value: number) => [`${value}%`, 'Progresso']}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="planned"
              name="Planejado"
              stroke="hsl(var(--muted-foreground))"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="actual"
              name="Realizado"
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
