'use client';

import * as React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import type { CommercialProposal } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Calendar, User, AlertTriangle, MoreHorizontal, Edit, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

interface ProposalCardProps {
  proposal: CommercialProposal;
  isOverlay?: boolean;
  onEdit: (proposal: CommercialProposal) => void;
  onDelete: (proposalId: string) => void;
}

export function ProposalCard({ proposal, isOverlay, onEdit, onDelete }: ProposalCardProps) {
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
      className={cn(
        'cursor-grab active:cursor-grabbing group relative',
        isDragging && 'opacity-50 z-50',
        isOverlay && 'shadow-2xl',
        isExpired && 'border-destructive bg-destructive/10'
      )}
    >
      <div {...listeners} {...attributes} className="absolute inset-0 z-0" />
      <CardHeader className="pb-2 relative z-10">
        <div className="flex justify-between items-start">
            <CardTitle className="text-base pr-8">{proposal.projectName}</CardTitle>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-7 w-7 absolute top-2 right-2">
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onEdit(proposal)}>
                        <Edit className="mr-2 h-4 w-4" /> Editar Proposta
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => onDelete(proposal.id)}>
                        <Trash2 className="mr-2 h-4 w-4" /> Excluir
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
        <CardDescription className="flex items-center gap-2">
            <User className="w-3 h-3" />
            {proposal.client}
        </CardDescription>
      </CardHeader>
      <CardContent className="relative z-10">
        <p className="text-lg font-bold text-primary">{formatCurrency(proposal.value)}</p>
      </CardContent>
       <CardFooter className="relative z-10 pt-2 pb-4">
         <div className="flex justify-between items-center w-full">
            {proposal.discipline && <Badge variant="outline">{proposal.discipline}</Badge>}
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
      </CardFooter>
    </Card>
  );
}
