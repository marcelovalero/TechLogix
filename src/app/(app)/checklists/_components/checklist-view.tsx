'use client';

import * as React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Checklist, ChecklistItem, ChecklistItemStatus, DisciplineInfo } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Check, X, Minus } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface ChecklistViewProps {
  initialChecklists: Checklist[];
  disciplines: DisciplineInfo[];
}

export function ChecklistView({ initialChecklists, disciplines }: ChecklistViewProps) {
  const [checklists, setChecklists] = React.useState(initialChecklists);

  const handleStatusChange = (checklistId: string, itemId: string, status: ChecklistItemStatus) => {
    setChecklists(prevChecklists =>
      prevChecklists.map(list => {
        if (list.id === checklistId) {
          const newItems = list.items.map(item =>
            item.id === itemId ? { ...item, status } : item
          );
          return { ...list, items: newItems };
        }
        return list;
      })
    );
  };

  const calculateProgress = (items: ChecklistItem[]) => {
    const relevantItems = items.filter(item => item.status === 'checked' || item.status === 'unchecked');
    if (relevantItems.length === 0) return 0;
    const completedItems = items.filter(item => item.status === 'checked').length;
    return (completedItems / relevantItems.length) * 100;
  };
  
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
            <p>Adicione dados de checklist para começar a usar esta funcionalidade.</p>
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
        <Accordion type="single" collapsible className="w-full" defaultValue={checklists[0]?.id}>
          {checklists.map(checklist => {
            const discipline = disciplines.find(d => d.id === checklist.disciplineId);
            const progress = calculateProgress(checklist.items);

            return (
              <AccordionItem value={checklist.id} key={checklist.id}>
                <AccordionTrigger className="hover:no-underline py-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full sm:pr-4">
                    <div className="text-left flex items-center gap-3">
                      {discipline && (
                        <span
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: discipline.color }}
                        />
                      )}
                      <h3 className="font-bold text-lg text-foreground/90">{discipline?.name || checklist.name}</h3>
                    </div>
                    <div className="flex items-center gap-4 mt-2 sm:mt-0 w-full sm:w-64">
                      <Progress value={progress} className="h-2 w-full" />
                      <span className="text-sm font-semibold text-primary w-12 text-right">{Math.round(progress)}%</span>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="p-4 pt-2">
                  <div className="space-y-4 rounded-md border border-border/50 p-4">
                    <TooltipProvider>
                      {checklist.items.map(item => (
                        <div key={item.id} className="flex items-start space-x-4">
                           <RadioGroup
                            value={item.status}
                            onValueChange={(value) => handleStatusChange(checklist.id, item.id, value as ChecklistItemStatus)}
                            className="flex gap-1.5 pt-1"
                          >
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Label htmlFor={`${item.id}-checked`} className={cn("flex h-6 w-6 cursor-pointer items-center justify-center rounded-sm border text-muted-foreground ring-offset-background transition-colors", item.status === 'checked' && 'bg-green-500/20 border-green-500 text-green-500')}>
                                  <Check className="h-4 w-4" />
                                </Label>
                              </TooltipTrigger>
                              <TooltipContent><p>Atendido</p></TooltipContent>
                            </Tooltip>
                            <RadioGroupItem value="checked" id={`${item.id}-checked`} className="sr-only" />
                            
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Label htmlFor={`${item.id}-unchecked`} className={cn("flex h-6 w-6 cursor-pointer items-center justify-center rounded-sm border text-muted-foreground ring-offset-background transition-colors", item.status === 'unchecked' && 'bg-red-500/20 border-red-500 text-red-500')}>
                                  <X className="h-4 w-4" />
                                </Label>
                              </TooltipTrigger>
                              <TooltipContent><p>Não Atendido</p></TooltipContent>
                            </Tooltip>
                            <RadioGroupItem value="unchecked" id={`${item.id}-unchecked`} className="sr-only" />
                            
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Label htmlFor={`${item.id}-na`} className={cn("flex h-6 w-6 cursor-pointer items-center justify-center rounded-sm border text-muted-foreground ring-offset-background transition-colors", item.status === 'not_applicable' && 'bg-slate-500/20 border-slate-500 text-slate-400')}>
                                  <Minus className="h-4 w-4" />
                                </Label>
                              </TooltipTrigger>
                              <TooltipContent><p>Não se Aplica</p></TooltipContent>
                            </Tooltip>
                            <RadioGroupItem value="not_applicable" id={`${item.id}-na`} className="sr-only" />
                          </RadioGroup>
                          <p
                            className={cn(
                              "text-sm leading-relaxed flex-1 pt-1.5",
                              getStatusClass(item.status)
                            )}
                          >
                            {item.text}
                          </p>
                        </div>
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
