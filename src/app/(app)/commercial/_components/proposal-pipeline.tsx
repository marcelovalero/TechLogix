'use client';

import * as React from 'react';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import type { CommercialProposal, ProposalStatus } from '@/lib/types';
import { ProposalCard } from './proposal-card';

type ProposalContainer = {
  id: string;
  title: ProposalStatus;
  proposals: CommercialProposal[];
};

interface ProposalPipelineProps {
  proposals: CommercialProposal[];
}

const KANBAN_COLUMNS: ProposalStatus[] = ['Análise de Viabilidade', 'Em Elaboração', 'Enviada', 'Em Negociação', 'Ganha', 'Perdida'];

function KanbanColumn({ title, proposals }: { title: string; proposals: CommercialProposal[] }) {
    return (
        <div className="w-80 flex-shrink-0">
            <div className="bg-card/50 rounded-lg">
                <div className="p-4 border-b border-border/50">
                    <h3 className="font-semibold text-lg flex items-center justify-between">
                        {title}
                        <span className="text-sm font-normal text-muted-foreground bg-secondary h-6 w-6 flex items-center justify-center rounded-full">
                            {proposals.length}
                        </span>
                    </h3>
                </div>
                <div className="p-2 space-y-2 min-h-[60px]">
                    {proposals.map(proposal => (
                        <ProposalCard key={proposal.id} proposal={proposal} />
                    ))}
                </div>
            </div>
        </div>
    );
}


export function ProposalPipeline({ proposals }: ProposalPipelineProps) {
  const proposalContainers = React.useMemo(() => {
    const containers = new Map<string, ProposalContainer>();
    
    KANBAN_COLUMNS.forEach(status => {
      containers.set(status, {
        id: status,
        title: status,
        proposals: proposals.filter(p => p.status === status),
      });
    });

    // Add any statuses from data that are not in the columns (like 'Declinada')
    proposals.forEach(p => {
        if (!containers.has(p.status)) {
            containers.set(p.status, {
                id: p.status,
                title: p.status,
                proposals: proposals.filter(prop => prop.status === p.status)
            });
        }
    });

    return containers;
  }, [proposals]);

  // DND context is set up for future drag-and-drop implementation
  return (
    <DndContext collisionDetection={closestCenter}>
        <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex gap-6 pb-4">
                {Array.from(proposalContainers.values()).map(container => (
                    (container.proposals.length > 0 || KANBAN_COLUMNS.includes(container.title)) &&
                    <KanbanColumn key={container.id} title={container.title} proposals={container.proposals} />
                ))}
            </div>
            <ScrollBar orientation="horizontal" />
        </ScrollArea>
    </DndContext>
  );
}
