'use client';

import * as React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Checklist, ChecklistItem, DisciplineInfo } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ChecklistViewProps {
  initialChecklists: Checklist[];
  disciplines: DisciplineInfo[];
}

export function ChecklistView({ initialChecklists, disciplines }: ChecklistViewProps) {
  const [checklists, setChecklists] = React.useState(initialChecklists);

  const handleToggle = (checklistId: string, itemId: string) => {
    setChecklists(prevChecklists =>
      prevChecklists.map(list => {
        if (list.id === checklistId) {
          return {
            ...list,
            items: list.items.map(item =>
              item.id === itemId ? { ...item, checked: !item.checked } : item
            ),
          };
        }
        return list;
      })
    );
  };

  const calculateProgress = (items: ChecklistItem[]) => {
    if (items.length === 0) return 0;
    const completed = items.filter(item => item.checked).length;
    return (completed / items.length) * 100;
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
                    {checklist.items.map(item => (
                      <div key={item.id} className="flex items-start space-x-3">
                        <Checkbox
                          id={`${checklist.id}-${item.id}`}
                          checked={item.checked}
                          onCheckedChange={() => handleToggle(checklist.id, item.id)}
                        />
                        <Label
                          htmlFor={`${checklist.id}-${item.id}`}
                          className={cn(
                            "text-sm leading-relaxed transition-colors cursor-pointer",
                            item.checked && "text-muted-foreground line-through"
                          )}
                        >
                          {item.text}
                        </Label>
                      </div>
                    ))}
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
