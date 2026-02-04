'use client';

import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import type { Revision } from '@/lib/types';
import { GitCommit } from 'lucide-react';

interface BudgetRevisionsProps {
  revisions: Revision[];
}

export function BudgetRevisions({ revisions }: BudgetRevisionsProps) {
  return (
    <div className="space-y-4">
      <h4 className="font-semibold text-muted-foreground">Histórico de Revisões</h4>
      <ScrollArea className="h-48 pr-4">
        <div className="space-y-4">
          {revisions.map((revision, index) => (
            <div key={revision.version} className="relative pl-6">
              {index < revisions.length -1 && <div className="absolute left-[7px] top-4 h-full w-px bg-border" />}
              <div className="flex items-start gap-4">
                <div className="flex h-4 w-4 items-center justify-center rounded-full bg-primary z-10 mt-1">
                  <GitCommit className="h-4 w-4 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">
                    {revision.version} - <span className="font-normal text-muted-foreground">{revision.date}</span>
                  </p>
                  <p className="text-sm text-muted-foreground">{revision.author}</p>
                  <ul className="mt-1 list-disc list-inside text-xs text-muted-foreground/80">
                    {revision.changes.map((change, i) => (
                      <li key={i}>{change}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
