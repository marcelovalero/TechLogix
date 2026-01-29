'use client';

import * as React from 'react';
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Competency } from '@/lib/types';

interface CompetencyRadarChartProps {
  data: Competency[];
}

export function CompetencyRadarChart({ data }: CompetencyRadarChartProps) {
  const chartData = data.map(item => ({
    subject: item.name,
    score: item.score,
    fullMark: 5,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Avaliação de Competências</CardTitle>
        <CardDescription>Visualização das competências essenciais e seus respectivos níveis de proficiência (1-5).</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
            <PolarGrid stroke="hsl(var(--border))" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
            <Radar
              name="Score"
              dataKey="score"
              stroke="hsl(var(--primary))"
              fill="hsl(var(--primary))"
              fillOpacity={0.6}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                borderColor: 'hsl(var(--border))',
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
