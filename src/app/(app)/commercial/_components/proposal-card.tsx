'use client';

import * as React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import type { CommercialProposal } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Calendar, User, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ProposalCardProps {
  proposal: CommercialProposal;
  isOverlay?: boolean;
}

export function ProposalCard({ proposal, isOverlay }: ProposalCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: proposal.id,
    data: {
      type: 'Proposal',
      proposal,
    },
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition: isDragging ? 'none' : undefined,
  };

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  const isExpired = proposal.status === 'Expirada';

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={cn(
        'cursor-grab active:cursor-grabbing',
        isDragging && 'opacity-50 z-50',
        isOverlay && 'shadow-2xl',
        isExpired && 'border-destructive bg-destructive/10'
      )}
    >
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{proposal.projectName}</CardTitle>
        <CardDescription className="flex items-center gap-2">
            <User className="w-3 h-3" />
            {proposal.client}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center">
            <p className="text-lg font-bold text-primary">{formatCurrency(proposal.value)}</p>
            {isExpired ? (
                 <Badge variant="destructive" className="flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> Expirada
                </Badge>
            ) : (
                proposal.validityDate && (
                     <div className="flex items-center text-xs text-muted-foreground gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>Val.: {format(new Date(proposal.validityDate), 'dd/MM/yy')}</span>
                    </div>
                )
            )}
        </div>
      </CardContent>
    </Card>
  );
}
