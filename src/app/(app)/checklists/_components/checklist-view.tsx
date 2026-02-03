'use client';

import * as React from 'react';
import {
  DndContext,
  useSensor,
  useSensors,
  PointerSensor,
  DragOverlay,
  useDraggable,
  useDroppable,
  type DragStartEvent,
  type DragEndEvent,
} from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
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
import { Check, X, Minus, GripVertical } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface ChecklistViewProps {
  checklists: Checklist[];
  disciplines: DisciplineInfo[];
  onStatusChange: (checklistId: string, newStatus: ChecklistItemStatus) => void;
  onChecklistMove: (checklistId: string, newDisciplineId: string) => void;
}

const DraggableItemContent = ({ item, onStatusChange }: { item: Checklist, onStatusChange: ChecklistViewProps['onStatusChange'] }) => {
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
  )
}

const DraggableChecklistItem = ({ item, onStatusChange }: { item: Checklist; onStatusChange: ChecklistViewProps['onStatusChange'] }) => {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
      id: item.id,
      data: item,
    });
  
    const style = {
      transform: CSS.Translate.toString(transform),
    };
  
    return (
      <div ref={setNodeRef} style={style} className={cn('flex items-stretch bg-card', isDragging && 'opacity-50 z-50')}>
        <div {...listeners} {...attributes} className="flex items-center px-4 cursor-grab touch-none text-muted-foreground/50 hover:text-muted-foreground border-r">
          <GripVertical className="h-5 w-5" />
        </div>
        <DraggableItemContent item={item} onStatusChange={onStatusChange} />
      </div>
    );
};


export function ChecklistView({ checklists, disciplines, onStatusChange, onChecklistMove }: ChecklistViewProps) {
  const [activeItem, setActiveItem] = React.useState<Checklist | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveItem(event.active.data.current as Checklist);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveItem(null);
    if (over && active.id !== over.id) {
      const checklistId = active.id.toString();
      const newDisciplineId = over.id.toString();
      const originalDisciplineId = (active.data.current as Checklist)?.disciplineId;

      if (originalDisciplineId && newDisciplineId && originalDisciplineId !== newDisciplineId) {
        if (disciplines.some(d => d.id === newDisciplineId)) {
          onChecklistMove(checklistId, newDisciplineId);
        }
      }
    }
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
    <TooltipProvider>
      <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <Card>
          <CardHeader>
            <CardTitle>Checklists de Disciplinas</CardTitle>
            <CardDescription>
              Acompanhe a verificação dos itens essenciais. Para mover um item, arraste-o e solte-o sobre o título da disciplina desejada.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full space-y-2">
              {Object.entries(groupedChecklists).map(([disciplineId, items]) => {
                const discipline = disciplines.find(d => d.id === disciplineId);
                const { setNodeRef, isOver } = useDroppable({ id: disciplineId });
                const bgColor = discipline?.color ? discipline.color.replace('hsl(', 'hsla(').replace(')', ', 0.15)') : undefined;
                const overBgColor = discipline?.color ? discipline.color.replace('hsl(', 'hsla(').replace(')', ', 0.4)') : 'hsl(var(--accent))';

                return (
                  <AccordionItem value={disciplineId} key={disciplineId} className="border-b-0 border border-border/50 rounded-lg overflow-hidden">
                    <AccordionTrigger
                      ref={setNodeRef}
                      className={cn("hover:no-underline p-4 transition-colors")}
                      style={{ backgroundColor: isOver ? overBgColor : bgColor }}
                    >
                      <div className="flex items-center gap-3">
                        {discipline && (
                          <span className="w-4 h-4 rounded-full" style={{ backgroundColor: discipline.color }} />
                        )}
                        <h3 className="font-bold text-lg text-foreground/90">{(discipline?.name || 'Sem Disciplina').toUpperCase()}</h3>
                        <span className="text-sm font-normal text-muted-foreground bg-background/50 h-6 w-6 flex items-center justify-center rounded-full">
                          {items.length}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-0 bg-card">
                      <div className="divide-y divide-border/30">
                          {items.map(item => (
                            <DraggableChecklistItem key={item.id} item={item} onStatusChange={onStatusChange} />
                          ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </CardContent>
        </Card>
        <DragOverlay>
          {activeItem ? (
            <div className="bg-card shadow-xl rounded-lg border border-primary/50 flex items-stretch">
                <div className="flex items-center px-4 cursor-grabbing text-primary border-r">
                    <GripVertical className="h-5 w-5" />
                </div>
                <DraggableItemContent item={activeItem} onStatusChange={() => {}} />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </TooltipProvider>
  );
}
