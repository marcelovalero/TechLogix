'use client';
import type { Task } from '@/lib/types';
import { cn } from '@/lib/utils';

export function PrecedenceStatus({ task }: { task: Task }) {
  const hasSpecs = task.technicalSpecs && task.technicalSpecs.plannedQuantity > 0;
  const progress = hasSpecs ? (task.technicalSpecs.measuredQuantity / task.technicalSpecs.plannedQuantity) * 100 : 0;
  const isTriggered = progress >= 80;

  if (!hasSpecs) {
    return <span className="text-[9px] text-muted-foreground/50">N/A</span>;
  }

  return (
    <div className={cn(
      'flex items-center justify-center gap-1.5 px-2 py-1 rounded-full text-[9px] font-bold w-fit',
      isTriggered ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-secondary/50 text-muted-foreground border border-border/50'
    )}>
      <span>{isTriggered ? '📡 ALERTA ENVIADO' : '⏳ AGUARDANDO 80%'}</span>
      {isTriggered && (
        <span className="animate-pulse">●</span>
      )}
    </div>
  );
}
