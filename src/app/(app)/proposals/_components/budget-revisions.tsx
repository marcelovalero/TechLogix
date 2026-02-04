'use client';

import type { Budget, BudgetStatus } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GitCommit, FilePen, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BudgetRevisionsProps {
  budget: Budget;
}

const statusConfig: Record<BudgetStatus, { icon: React.ElementType, color: string }> = {
  'Em Estudo': { icon: FilePen, color: 'text-yellow-400' },
  'Revisado': { icon: GitCommit, color: 'text-blue-400' },
  'Fechado': { icon: CheckCircle2, color: 'text-green-400' },
};

export function BudgetRevisions({ budget }: BudgetRevisionsProps) {
  const sortedRevisions = [...(budget.revisions || [])].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (!sortedRevisions || sortedRevisions.length === 0) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Revisões & Histórico</CardTitle>
                <CardDescription>Acompanhe a evolução e as mudanças deste orçamento.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="text-center text-muted-foreground py-10">
                    <p>Nenhuma revisão encontrada para este orçamento.</p>
                </div>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card>
        <CardHeader>
            <CardTitle>Revisões & Histórico</CardTitle>
            <CardDescription>Acompanhe a evolução e as mudanças deste orçamento.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="relative pl-6">
                 {/* Timeline Line */}
                <div className="absolute left-6 top-0 h-full w-0.5 bg-border/40" aria-hidden="true" />
                
                <div className="space-y-8">
                {sortedRevisions.map((revision, index) => {
                    const config = statusConfig[revision.status];
                    const Icon = config.icon;
                    return (
                        <div key={index} className="relative flex items-start">
                            <div className="absolute -left-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-background">
                                 <Icon className={cn("h-5 w-5", config.color)} />
                            </div>
                            <div className="ml-8 w-full">
                                <div className="flex items-center justify-between">
                                    <h4 className="font-bold text-lg text-foreground">
                                        Versão {revision.version} - <span className={config.color}>{revision.status}</span>
                                    </h4>
                                    <p className="text-sm text-muted-foreground">{revision.date}</p>
                                </div>
                                <p className="text-sm text-muted-foreground">por {revision.author}</p>
                                <ul className="mt-2 list-disc list-inside space-y-1 text-sm text-foreground/80">
                                    {revision.changes.map((change, i) => (
                                        <li key={i}>{change}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )
                })}
                </div>
            </div>
        </CardContent>
    </Card>
  );
}
