
'use client';

import type { Task } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export function LogbookTimeline({ tasks }: { tasks: Task[] }) {
  const sortedTasks = [...tasks].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const getOriginBadge = (origin: Task['origin']) => {
    switch (origin) {
      case 'ata':
        return <Badge variant="outline" className="bg-purple-500/10 text-purple-400 border-purple-500/20">{origin}</Badge>;
      case 'manual':
        return <Badge variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-500/20">{origin}</Badge>;
      case 'check-list':
        return <Badge variant="outline" className="bg-green-500/10 text-green-400 border-green-500/20">{origin}</Badge>;
      default:
        return <Badge variant="secondary">{origin}</Badge>;
    }
  };

  return (
    <div className="relative border-l-2 border-border ml-4 pl-8 space-y-8">
      {sortedTasks.map((task) => {
        let deviation: number | null = null;
        if (task.technicalSpecs && task.technicalSpecs.plannedQuantity > 0) {
          deviation = ((task.technicalSpecs.measuredQuantity - task.technicalSpecs.plannedQuantity) / task.technicalSpecs.plannedQuantity) * 100;
        }

        return (
          <div key={task.id} className="relative">
            <div className="absolute -left-[41px] mt-1.5 w-4 h-4 rounded-full border-2 border-card bg-primary" />
            
            <div className="bg-card p-4 rounded-xl border border-border/50">
              <header className="flex justify-between items-start mb-2">
                <span className="text-[10px] text-muted-foreground font-mono">
                  {new Date(task.date).toLocaleString('pt-BR')}
                </span>
                {getOriginBadge(task.origin)}
              </header>

              <h4 className="font-bold text-foreground">{task.subject}</h4>
              
              {task.technicalSpecs && (
                <div className="mt-2 text-xs text-muted-foreground bg-secondary/50 p-2 rounded">
                  📊 Medição: {task.technicalSpecs.measuredQuantity}{task.technicalSpecs.unit}
                  {deviation !== null && (
                    <span className={cn('ml-2 text-[10px]', deviation > 0 ? 'text-destructive' : 'text-health-good')}>
                      (D: {deviation.toFixed(1)}%)
                    </span>
                  )}
                </div>
              )}

              {task.attachments && task.attachments.length > 0 && (
                <div className="flex gap-2 mt-3">
                  {task.attachments.slice(0, 3).map((img, i) => (
                    <div key={i} className="relative w-12 h-12">
                      <Image src={img} alt={`Preview ${i}`} className="rounded object-cover border border-border/50" layout="fill" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
