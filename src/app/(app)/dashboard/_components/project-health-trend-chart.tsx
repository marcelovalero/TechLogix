'use client';

import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { analyticsService } from '@/services/analyticsService';
import { storageService } from '@/services/storageService';
import type { Task } from '@/lib/types';
import { useState, useEffect } from 'react';

export function ScheduleEvolutionChart() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const tasks = storageService.get<Task[]>('tasks') || [];
    const sCurveData = analyticsService.getSCurveData(tasks);
    setData(sCurveData);
  }, []);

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
