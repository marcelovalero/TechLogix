'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { KeyIndicator } from '@/lib/types';
import { Info, Target } from 'lucide-react';

interface KeyPerformanceIndicatorsProps {
  data: KeyIndicator[];
}

const getProgressColor = (value: number, target: number) => {
  const percentage = value / target;
  if (percentage >= 1) return 'bg-health-good';
  if (percentage >= 0.9) return 'bg-health-warning';
  return 'bg-health-danger';
};

export function KeyPerformanceIndicators({ data }: KeyPerformanceIndicatorsProps) {
  return (
    <TooltipProvider>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Indicadores-Chave de Performance (KPIs)
          </CardTitle>
          <CardDescription>
            Métricas objetivas que refletem a performance em áreas críticas para o sucesso dos projetos.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-3 gap-6">
          {data.map((kpi) => (
            <div key={kpi.name} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <h4 className="font-semibold flex items-center gap-2">
                  {kpi.name}
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs">
                      <h4 className="font-bold mb-1">O que é?</h4>
                      <p>{kpi.description}</p>
                      <h4 className="font-bold mt-2 mb-1">Métrica</h4>
                      <p className="font-mono text-xs">{kpi.metric}</p>
                    </TooltipContent>
                  </Tooltip>
                </h4>
                <div className="flex items-center gap-1 text-muted-foreground">
                    <Target className="h-3 w-3" />
                    <span className="font-medium">{kpi.target}%</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Progress 
                    value={kpi.value} 
                    indicatorClassName={getProgressColor(kpi.value, kpi.target)} 
                />
                <span className="font-bold text-lg text-foreground w-12 text-right">{kpi.value}%</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </TooltipProvider>
  );
}
