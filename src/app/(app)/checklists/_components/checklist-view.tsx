'use client';

import * as React from 'react';
import Image from 'next/image';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Checklist, ChecklistItemStatus, DisciplineInfo } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Check, X, Minus, Image as ImageIcon, FileText } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface ChecklistViewProps {
  checklists: Checklist[];
  disciplines: DisciplineInfo[];
  onStatusChange: (checklistId: string, newStatus: ChecklistItemStatus) => void;
}

export function ChecklistView({ checklists, disciplines, onStatusChange }: ChecklistViewProps) {
  
  const getStatusClass = (status: ChecklistItemStatus) => {
    switch (status) {
      case 'checked':
        return 'text-muted-foreground line-through';
      case 'unchecked':
        return 'text-destructive font-medium';
      case 'not_applicable':
        return 'italic text-muted-foreground/60';
      default:
        return 'text-foreground';
    }
  };
  
  const handleToggleStatus = (checklistId: string, currentStatus: ChecklistItemStatus, newStatus: ChecklistItemStatus) => {
    const finalStatus = currentStatus === newStatus ? 'pending' : newStatus;
    onStatusChange(checklistId, finalStatus);
  };
  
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

  return (
    <Card>
      <CardHeader>
        <CardTitle>Checklists de Disciplinas</CardTitle>
        <CardDescription>
          Acompanhe a verificação dos itens essenciais para cada disciplina do projeto.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full space-y-2">
          {Object.entries(groupedChecklists).map(([disciplineId, items]) => {
            const discipline = disciplines.find(d => d.id === disciplineId);
            const bgColor = discipline?.color ? discipline.color.replace('hsl(', 'hsla(').replace(')', ', 0.15)') : undefined;

            return (
              <AccordionItem value={disciplineId} key={disciplineId} className="border-b-0 border border-border/50 rounded-lg overflow-hidden">
                <AccordionTrigger 
                  className="hover:no-underline p-4"
                  style={{ backgroundColor: bgColor }}
                >
                  <div className="flex items-center gap-3">
                    {discipline && (
                      <span
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: discipline.color }}
                      />
                    )}
                    <h3 className="font-bold text-lg text-foreground/90">{(discipline?.name || 'Sem Disciplina').toUpperCase()}</h3>
                    <span className="text-sm font-normal text-muted-foreground bg-background/50 h-6 w-6 flex items-center justify-center rounded-full">
                      {items.length}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="p-4 bg-card">
                  <div className="space-y-4">
                    <TooltipProvider>
                      {items.map(item => (
                        <Card key={item.id} className="p-4 bg-background/50">
                          <div className="flex items-start space-x-4">
                            <div className="flex gap-1.5 pt-1">
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Label
                                    onClick={() => handleToggleStatus(item.id, item.status, 'checked')}
                                    className={cn("flex h-6 w-6 cursor-pointer items-center justify-center rounded-sm border text-muted-foreground ring-offset-background transition-colors", item.status === 'checked' && 'bg-green-500/20 border-green-500 text-green-500')}
                                  >
                                    <Check className="h-4 w-4" />
                                  </Label>
                                </TooltipTrigger>
                                <TooltipContent><p>Atendido</p></TooltipContent>
                              </Tooltip>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Label
                                    onClick={() => handleToggleStatus(item.id, item.status, 'unchecked')}
                                    className={cn("flex h-6 w-6 cursor-pointer items-center justify-center rounded-sm border text-muted-foreground ring-offset-background transition-colors", item.status === 'unchecked' && 'bg-red-500/20 border-red-500 text-red-500')}
                                  >
                                    <X className="h-4 w-4" />
                                  </Label>
                                </TooltipTrigger>
                                <TooltipContent><p>Não Atendido</p></TooltipContent>
                              </Tooltip>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Label
                                    onClick={() => handleToggleStatus(item.id, item.status, 'not_applicable')}
                                    className={cn("flex h-6 w-6 cursor-pointer items-center justify-center rounded-sm border text-muted-foreground ring-offset-background transition-colors", item.status === 'not_applicable' && 'bg-slate-500/20 border-slate-500 text-slate-400')}
                                  >
                                    <Minus className="h-4 w-4" />
                                  </Label>
                                </TooltipTrigger>
                                <TooltipContent><p>Não se Aplica</p></TooltipContent>
                              </Tooltip>
                            </div>
                            <div className="flex-1 space-y-2">
                                <p className={cn("text-sm font-medium leading-relaxed", getStatusClass(item.status))}>
                                {item.name}
                                </p>
                                {item.description && (
                                <p className="text-xs text-muted-foreground flex items-start gap-2">
                                    <FileText className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                                    {item.description}
                                </p>
                                )}
                            </div>
                            {item.imageUrl && (
                                <div className="w-32 h-24 relative rounded-md overflow-hidden border border-border/50">
                                    <Image src={item.imageUrl} alt={item.name} layout="fill" objectFit="cover" />
                                </div>
                            )}
                          </div>
                        </Card>
                      ))}
                    </TooltipProvider>
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </CardContent>
    </Card>
  );
}
