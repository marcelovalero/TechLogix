'use client';

import * as React from 'react';
import type { Checklist, ChecklistItemStatus, DisciplineInfo } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Check, X, Minus } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Label } from '@/components/ui/label';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

interface ChecklistViewProps {
  checklists: Checklist[];
  disciplines: DisciplineInfo[];
  onStatusChange: (checklistId: string, newStatus: ChecklistItemStatus) => void;
}

const ChecklistItem = ({ item, onStatusChange }: { item: Checklist, onStatusChange: (checklistId: string, newStatus: ChecklistItemStatus) => void }) => {
  const getStatusClass = (status: ChecklistItemStatus) => {
    switch (status) {
      case 'checked': return 'text-muted-foreground line-through';
      case 'unchecked': return 'text-destructive font-medium';
      case 'not_applicable': return 'italic text-muted-foreground/60';
      default: return 'text-foreground';
    }
  };

  const handleToggleStatus = (checklistId: string, currentStatus: ChecklistItemStatus, newStatus: ChecklistItemStatus) => {
    const finalStatus = currentStatus === newStatus ? 'pending' : newStatus;
    onStatusChange(checklistId, finalStatus);
  };

  return (
    <div className="flex items-start space-x-4 p-4 w-full">
      <div className="flex gap-1.5 pt-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <Label onClick={() => handleToggleStatus(item.id, item.status, 'checked')} className={cn("flex h-6 w-6 cursor-pointer items-center justify-center rounded-sm border text-muted-foreground ring-offset-background transition-colors", item.status === 'checked' && 'bg-green-500/20 border-green-500 text-green-500')} >
              <Check className="h-4 w-4" />
            </Label>
          </TooltipTrigger>
          <TooltipContent><p>Atendido</p></TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Label onClick={() => handleToggleStatus(item.id, item.status, 'unchecked')} className={cn("flex h-6 w-6 cursor-pointer items-center justify-center rounded-sm border text-muted-foreground ring-offset-background transition-colors", item.status === 'unchecked' && 'bg-red-500/20 border-red-500 text-red-500')} >
              <X className="h-4 w-4" />
            </Label>
          </TooltipTrigger>
          <TooltipContent><p>Não Atendido</p></TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Label onClick={() => handleToggleStatus(item.id, item.status, 'not_applicable')} className={cn("flex h-6 w-6 cursor-pointer items-center justify-center rounded-sm border text-muted-foreground ring-offset-background transition-colors", item.status === 'not_applicable' && 'bg-slate-500/20 border-slate-500 text-slate-400')} >
              <Minus className="h-4 w-4" />
            </Label>
          </TooltipTrigger>
          <TooltipContent><p>Não se Aplica</p></TooltipContent>
        </Tooltip>
      </div>
      <div className="flex-1 space-y-1">
        <p className={cn("text-sm font-medium leading-none", getStatusClass(item.status))}>
          {item.name}
        </p>
        {item.description && (
          <p className="text-xs text-muted-foreground">
            {item.description}
          </p>
        )}
      </div>
    </div>
  );
};


export function ChecklistView({ checklists, disciplines, onStatusChange }: ChecklistViewProps) {
  const groupedChecklists = checklists.reduce((acc, checklist) => {
    (acc[checklist.disciplineId] = acc[checklist.disciplineId] || []).push(checklist);
    return acc;
  }, {} as Record<string, Checklist[]>);

  if (checklists.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Checklists de Disciplinas</CardTitle>
          <CardDescription>
            Acompanhe a verificação dos itens essenciais para cada disciplina do projeto.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center h-64 text-center text-muted-foreground border-2 border-dashed border-border rounded-lg">
            <h3 className="text-xl font-semibold">Nenhum checklist encontrado.</h3>
            <p>Adicione um novo checklist para começar.</p>
          </div>
        </CardContent>
      </Card>
    );
  }
  
  const sortedDisciplines = disciplines
    .filter(d => groupedChecklists[d.id] && groupedChecklists[d.id].length > 0)
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <TooltipProvider>
      <Accordion type="single" collapsible className="w-full space-y-4">
        {sortedDisciplines.map((discipline) => {
          const items = groupedChecklists[discipline.id];
          
          return (
            <AccordionItem value={discipline.id} key={discipline.id} className="border-border/30 rounded-lg border bg-card overflow-hidden">
                <AccordionTrigger className="p-3 hover:no-underline hover:bg-muted/50">
                    <div className="flex items-center gap-3">
                        {discipline && (
                            <span className="w-4 h-4 rounded-full" style={{ backgroundColor: discipline.color }} />
                        )}
                        <h3 className="font-bold text-lg text-foreground/90">{discipline.name.toUpperCase()}</h3>
                        <span className="text-sm font-normal text-muted-foreground bg-background/50 h-6 w-6 flex items-center justify-center rounded-full">
                            {items.length}
                        </span>
                    </div>
                </AccordionTrigger>
                <AccordionContent>
                    <div className="divide-y divide-border/30 border-t border-border/30">
                        {items.map(item => (
                            <ChecklistItem key={item.id} item={item} onStatusChange={onStatusChange} />
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </TooltipProvider>
  );
}
