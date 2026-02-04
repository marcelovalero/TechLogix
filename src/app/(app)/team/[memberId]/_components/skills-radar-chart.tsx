'use client';

import * as React from 'react';
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Skill } from '@/lib/types';
import { Info } from 'lucide-react';
import { Tooltip as InfoTooltip, TooltipContent as InfoTooltipContent, TooltipTrigger as InfoTooltipTrigger, TooltipProvider } from '@/components/ui/tooltip';

interface SkillsRadarChartProps {
  data: Skill[];
}

export function SkillsRadarChart({ data }: SkillsRadarChartProps) {
  const chartData = data.map(item => ({
    subject: item.name,
    score: item.score,
    fullMark: 5,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Radar de Soft Skills
          <TooltipProvider>
            <InfoTooltip>
              <InfoTooltipTrigger>
                <Info className="h-4 w-4 text-muted-foreground" />
              </InfoTooltipTrigger>
              <InfoTooltipContent className="max-w-xs">
                <h4 className="font-bold">O que é o Radar de Soft Skills?</h4>
                <p>Esta é uma avaliação 360° das competências comportamentais. Um score de 1 indica uma área de grande oportunidade de desenvolvimento, enquanto 5 representa excelência e referência para a equipe.</p>
              </InfoTooltipContent>
            </InfoTooltip>
          </TooltipProvider>
        </CardTitle>
        <CardDescription>Visualização das competências comportamentais essenciais e seus respectivos níveis de proficiência (1-5).</CardDescription>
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
