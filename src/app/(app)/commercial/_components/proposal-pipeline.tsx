'use client';

import * as React from 'react';
import {
  DndContext,
  useSensor,
  useSensors,
  PointerSensor,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
  useDroppable,
} from '@dnd-kit/core';
import type { CommercialProposal, ProposalStatus } from '@/lib/types';
import { ProposalCard } from './proposal-card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface ColumnProps {
  id: string;
  title: string;
  proposals: CommercialProposal[];
  onEdit: (proposal: CommercialProposal) => void;
  onDelete: (proposalId: string) => void;
}

function KanbanColumn({ id, title, proposals, onEdit, onDelete }: ColumnProps) {
    const { setNodeRef, isOver } = useDroppable({ id });
    const totalValue = proposals.reduce((acc, p) => acc + p.value, 0);
    const formatCurrency = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', notation: 'compact' }).format(value);

    return (
      <div className="w-72 flex-shrink-0">
        <div className="flex h-full flex-col rounded-lg">
          <div className="mb-2 flex items-center justify-between p-2">
            <h3 className="font-semibold">{title} ({proposals.length})</h3>
            <span className="text-sm font-semibold text-muted-foreground">
              {formatCurrency(totalValue)}
            </span>
          </div>
          <ScrollArea 
            ref={setNodeRef}
            className={cn("flex-1 rounded-md bg-muted/50 p-2 transition-colors", isOver && "bg-accent")}
          >
            <div className="space-y-2 min-h-[100px]">
              {proposals.map(p => (
                <ProposalCard key={p.id} proposal={p} onEdit={onEdit} onDelete={onDelete} />
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    );
}


type ProposalContainer = {
  id: string;
  title: ProposalStatus;
  proposals: CommercialProposal[];
};

interface ProposalPipelineProps {
  proposals: CommercialProposal[];
  onProposalMove: (proposalId: string, newStatus: ProposalStatus) => void;
  onEdit: (proposal: CommercialProposal) => void;
  onDelete: (proposalId: string) => void;
}

export function ProposalPipeline({ proposals, onProposalMove, onEdit, onDelete }: ProposalPipelineProps) {
  const [proposalContainers, setProposalContainers] = React.useState<Map<string, ProposalContainer>>(new Map());
  const [activeProposal, setActiveProposal] = React.useState<CommercialProposal | null>(null);

  React.useEffect(() => {
    const columns: ProposalStatus[] = ['Em Elaboração', 'Enviada', 'Em Negociação', 'Ganha', 'Perdida', 'Expirada'];
    const newContainers = new Map<string, ProposalContainer>();
    
    columns.forEach(status => {
      newContainers.set(status, {
        id: status,
        title: status,
        proposals: proposals.filter(p => p.status === status),
      });
    });
    setProposalContainers(newContainers);
  }, [proposals]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const proposal = proposals.find(p => p.id === active.id);
    setActiveProposal(proposal || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveProposal(null);

    if (!over) return;
    
    const activeId = active.id as string;
    const overId = over.id as string;

    const activeProposalData = proposals.find(p => p.id === activeId);
    if (!activeProposalData) return;

    const currentStatus = activeProposalData.status;
    const targetStatus = overId as ProposalStatus;
    
    if (proposalContainers.has(targetStatus) && targetStatus !== currentStatus) {
      onProposalMove(activeId, targetStatus);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
        <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex gap-6 p-1">
                {Array.from(proposalContainers.values()).map(container => (
                    <KanbanColumn 
                        key={container.id} 
                        id={container.id} 
                        title={container.title} 
                        proposals={container.proposals}
                        onEdit={onEdit}
                        onDelete={onDelete}
                    />
                ))}
            </div>
        </ScrollArea>
      <DragOverlay>
        {activeProposal ? <ProposalCard proposal={activeProposal} isOverlay onEdit={() => {}} onDelete={() => {}} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
