'use client';

import type { FC } from 'react';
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
import { Progress } from '@/components/ui/progress';


const ChecklistItem: FC<{ item: Checklist, onStatusChange: (checklistId: string, newStatus: ChecklistItemStatus) => void }> = ({ item, onStatusChange }) => {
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

interface ChecklistViewProps {
  checklists: Checklist[];
  disciplines: DisciplineInfo[];
  onStatusChange: (checklistId: string, newStatus: ChecklistItemStatus) => void;
}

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
          const totalItems = items.filter(i => i.status !== 'not_applicable').length;
          const completedItems = items.filter(i => i.status === 'checked').length;
          const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
          const isCompleted = progress === 100;
          
          return (
            <AccordionItem 
              value={discipline.id} 
              key={discipline.id} 
              className={cn(
                "border-border/30 rounded-lg border bg-card overflow-hidden transition-colors",
                isCompleted && "border-green-500/30 bg-green-500/5"
              )}
            >
                <AccordionTrigger className="p-4 hover:no-underline hover:bg-muted/50 text-left">
                    <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-3">
                            <div className={cn(
                                "relative flex h-10 w-10 items-center justify-center rounded-lg",
                                isCompleted ? "bg-green-500/10 text-green-500" : "bg-primary/10"
                            )}>
                                <span className="w-4 h-4 rounded-full" style={{ backgroundColor: discipline.color }} />
                                {isCompleted && (
                                    <div className="absolute -top-1 -right-1 bg-background rounded-full p-0.5 border-2 border-card">
                                        <Check size={10} className="text-green-500" strokeWidth={3} />
                                    </div>
                                )}
                            </div>
                            <div>
                                <h3 className={cn("font-bold text-lg", isCompleted ? "text-green-400" : "text-foreground/90")}>{discipline.name.toUpperCase()}</h3>
                                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{completedItems} de {totalItems} verificados</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="text-right">
                                <span className={cn("text-sm font-black", isCompleted ? "text-green-500" : "text-foreground")}>
                                {progress}%
                                </span>
                                <Progress value={progress} className="w-20 h-1.5 mt-1" indicatorClassName={isCompleted ? "bg-green-500" : "bg-primary"} />
                            </div>
                        </div>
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
