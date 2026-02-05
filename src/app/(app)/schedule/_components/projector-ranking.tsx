'use client';

import { Award, Clock, RotateCcw } from 'lucide-react';
import type { DesignerPerformance } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

interface DesignerRankingCardProps {
  rankingData: DesignerPerformance[];
}

export function DesignerRankingCard({ rankingData }: DesignerRankingCardProps) {

  const getStatusInfo = (rating: number): { text: string; className: string } => {
    if (rating >= 9) return { text: 'Excelente', className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' };
    if (rating >= 7) return { text: 'Estável', className: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400' };
    if (rating >= 5) return { text: 'Atenção', className: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-400' };
    return { text: 'Crítico', className: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400' };
  };

  const getRatingColor = (rating: number): string => {
    if (rating >= 9) return 'bg-emerald-500';
    if (rating >= 7) return 'bg-blue-500';
    if (rating >= 5) return 'bg-yellow-500';
    return 'bg-rose-500';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Award className="text-primary" /> Ranking de Performance (IA)
        </CardTitle>
        <CardDescription>Avaliação baseada em Prazo (MS Project) vs. Retrabalho (Revisões e Conflitos).</CardDescription>
      </CardHeader>

      <CardContent className="divide-y divide-border/50 p-0">
        {rankingData.sort((a,b) => b.rating - a.rating).map((p) => (
          <div key={p.name} className="p-4 hover:bg-muted/50 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className={cn(
                'w-12 h-12 rounded-full flex items-center justify-center font-bold text-white flex-shrink-0',
                getRatingColor(p.rating)
              )}>
                {p.rating.toFixed(1)}
              </div>
              <div>
                <p className="font-bold text-foreground">{p.name}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                  <span className="text-xs flex items-center gap-1 text-muted-foreground">
                    <Clock size={12} /> {p.onTimePercentage.toFixed(0)}% no prazo
                  </span>
                  <span className="text-xs flex items-center gap-1 text-muted-foreground">
                    <RotateCcw size={12} /> {p.reworkIndex} revisões
                  </span>
                </div>
              </div>
            </div>
            
            <div className="text-right w-full sm:w-auto">
              <span className={cn(
                'px-3 py-1 rounded-full text-xs font-bold uppercase',
                getStatusInfo(p.rating).className
              )}>
                {getStatusInfo(p.rating).text}
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
