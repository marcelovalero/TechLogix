'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { Objective } from '@/lib/types';
import { Target } from 'lucide-react';

interface ObjectivesProgressProps {
  data: Objective[];
}

export function ObjectivesProgress({ data }: ObjectivesProgressProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Objetivos e Resultados-Chave (Trimestre)</CardTitle>
        <CardDescription>Metas definidas para o ciclo atual e o progresso em cada uma delas.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {data.map((objective, index) => (
          <div key={index}>
            <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              {objective.title}
            </h4>
            <div className="space-y-4 pl-7">
              {objective.keyResults.map((kr, krIndex) => (
                <div key={krIndex}>
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm text-muted-foreground">{kr.description}</p>
                    <span className="text-sm font-semibold text-primary">{kr.progress}%</span>
                  </div>
                  <Progress value={kr.progress} className="h-2" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
