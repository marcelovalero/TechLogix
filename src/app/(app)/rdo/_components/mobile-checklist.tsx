'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import type { ChecklistFVSItem } from '@/lib/types';

interface MobileChecklistProps {
    taskName: string;
    items: ChecklistFVSItem[];
    onUpdate: (index: number, status: ChecklistFVSItem['status']) => void;
}

export function MobileChecklist({ taskName, items, onUpdate }: MobileChecklistProps) {
  return (
    <div className="bg-card rounded-xl p-4 border border-border/50">
      <h3 className="text-sm font-bold text-primary mb-4 uppercase tracking-wider">
        Checklist de Qualidade: {taskName}
      </h3>
      
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div key={idx} className="flex flex-col gap-2 pb-3 border-b border-border/50 last:border-0">
            <p className="text-sm text-foreground">{item.description}</p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onUpdate(idx, 'Conforme')}
                className={cn(
                    "flex-1 text-[10px] font-bold",
                    item.status === 'Conforme' 
                        ? 'bg-health-good/20 text-health-good border-health-good/30 hover:bg-health-good/30'
                        : 'text-muted-foreground'
                )}
              >
                CONFORME
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onUpdate(idx, 'Não Conforme')}
                className={cn(
                    "flex-1 text-[10px] font-bold",
                    item.status === 'Não Conforme' 
                        ? 'bg-destructive/10 text-destructive border-destructive/30 hover:bg-destructive/20'
                        : 'text-muted-foreground'
                )}
              >
                NÃO CONFORME
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
