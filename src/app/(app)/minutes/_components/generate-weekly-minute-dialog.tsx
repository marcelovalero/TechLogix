'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import type { Task, Ata } from '@/lib/types';
import { ClipboardList, Plus, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { v4 as uuidv4 } from 'uuid';

interface GenerateWeeklyMinuteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tasks: Task[];
  onSave: (minute: Ata) => void;
}

export function GenerateWeeklyMinuteDialog({ open, onOpenChange, tasks, onSave }: GenerateWeeklyMinuteDialogProps) {
  const [selectedTaskIds, setSelectedTaskIds] = React.useState<Set<string>>(new Set());
  const [newPautaItems, setNewPautaItems] = React.useState<string[]>([]);
  const [newPautaInput, setNewPautaInput] = React.useState('');
  const [notes, setNotes] = React.useState('');
  const { toast } = useToast();

  const handleToggleTask = (taskId: string) => {
    setSelectedTaskIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(taskId)) {
        newSet.delete(taskId);
      } else {
        newSet.add(taskId);
      }
      return newSet;
    });
  };

  const handleAddNewPautaItem = () => {
    if (newPautaInput.trim()) {
      setNewPautaItems(prev => [...prev, newPautaInput.trim()]);
      setNewPautaInput('');
    }
  };

  const handleRemoveNewPautaItem = (index: number) => {
    setNewPautaItems(prev => prev.filter((_, i) => i !== index));
  }

  const handleSaveAta = () => {
    const selectedTasks = tasks.filter(task => selectedTaskIds.has(task.id));
    
    if (selectedTasks.length === 0 && newPautaItems.length === 0) {
        toast({
            variant: 'destructive',
            title: 'Nenhum item na pauta',
            description: 'Selecione ou adicione pelo menos um item para gerar a ata.',
        });
      return;
    }

    const today = new Date();
    const dateFormatted = format(today, "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
    
    let summary = `Ata de Reunião Semanal - ${dateFormatted}\n\n`;
    
    summary += '--- TAREFAS EM ANDAMENTO ---\n';
    if (selectedTasks.length > 0) {
      summary += selectedTasks
        .map(task => `[${task.status}] ${task.title} (Responsável: ${task.responsible}, Prazo: ${format(new Date(task.dueDate), 'dd/MM/yyyy')})`)
        .join('\n');
    } else {
        summary += 'Nenhuma tarefa em andamento selecionada.\n';
    }

    summary += '\n\n--- NOVOS PONTOS DISCUTIDOS ---\n';
     if (newPautaItems.length > 0) {
        summary += newPautaItems.map(item => `- ${item}`).join('\n');
    } else {
        summary += 'Nenhum novo ponto adicionado.\n';
    }

    if (notes.trim()) {
        summary += `\n\n--- ANOTAÇÕES ADICIONAIS ---\n${notes.trim()}`;
    }

    const newAta: Ata = {
        id: `ATA-AI-${uuidv4().substring(0, 8)}`,
        date: format(today, 'yyyy-MM-dd'),
        project: 'Reunião Semanal',
        discipline: ['Coordenação'],
        subject: `Ata de Reunião Semanal - ${dateFormatted}`,
        summary: summary,
        responsibles: ['Equipe'],
        type: 'Reunião',
        status: 'Concluído',
        isGenerated: true,
    };

    onSave(newAta);
    toast({
        title: 'Ata da Reunião Salva!',
        description: 'A nova ata foi adicionada ao Logbook.',
    });
    onOpenChange(false);
  };

  const handleClose = (isOpen: boolean) => {
    if (!isOpen) {
      setTimeout(() => {
        setSelectedTaskIds(new Set());
        setNewPautaItems([]);
        setNewPautaInput('');
        setNotes('');
      }, 200);
    }
    onOpenChange(isOpen);
  };

  const activeTasks = tasks.filter(t => t.status !== 'Done');

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
             <ClipboardList className="w-6 h-6 text-primary" /> Pauta da Reunião Semanal
          </DialogTitle>
          <DialogDescription>
            Selecione tarefas existentes, adicione novos pontos e faça anotações para a ata da reunião.
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex-1 grid grid-cols-2 gap-6 overflow-hidden py-4">
            <div className='flex flex-col gap-4'>
                <h4 className="text-lg font-semibold text-foreground">Pauta da Reunião</h4>
                <div className='flex-1 flex flex-col gap-4 overflow-hidden'>
                    <Label>Tarefas em andamento</Label>
                    <ScrollArea className="flex-1 rounded-md border p-2">
                      <div className="space-y-2 p-2">
                        {activeTasks.length > 0 ? activeTasks.map(task => (
                            <div key={task.id} className="flex items-center space-x-3 p-2 rounded-md hover:bg-secondary transition-colors">
                              <Checkbox
                                id={`task-pauta-${task.id}`}
                                checked={selectedTaskIds.has(task.id)}
                                onCheckedChange={() => handleToggleTask(task.id)}
                              />
                              <Label htmlFor={`task-pauta-${task.id}`} className="flex-1 cursor-pointer">
                                <p className="font-medium text-foreground/90">{task.title}</p>
                                <p className="text-xs text-muted-foreground">{task.project} • Prazo: {format(new Date(task.dueDate), 'dd/MM/yyyy')}</p>
                              </Label>
                            </div>
                          )) : (
                            <div className="text-center text-muted-foreground py-10">
                                <p>Nenhuma tarefa ativa para exibir.</p>
                            </div>
                          )
                        }
                      </div>
                    </ScrollArea>

                    <Label>Novos pontos para discutir</Label>
                    <div className="flex gap-2">
                        <Input 
                            placeholder="Adicionar novo item à pauta..."
                            value={newPautaInput}
                            onChange={(e) => setNewPautaInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleAddNewPautaItem();
                                }
                            }}
                        />
                        <Button size="icon" onClick={handleAddNewPautaItem}><Plus/></Button>
                    </div>
                     <ScrollArea className="h-24 rounded-md border p-2">
                        {newPautaItems.map((item, index) => (
                            <div key={index} className="flex justify-between items-center p-2 rounded-md hover:bg-secondary">
                                <p className='text-sm'>{item}</p>
                                <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => handleRemoveNewPautaItem(index)}><Trash2 className="h-4 w-4 text-destructive"/></Button>
                            </div>
                        ))}
                    </ScrollArea>
                </div>
            </div>

            <div className='flex flex-col gap-4'>
                <h4 className="text-lg font-semibold text-foreground">Anotações da Reunião</h4>
                <Textarea
                    placeholder="Faça anotações e comentários durante a reunião aqui..."
                    className="h-full flex-1"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                />
            </div>
        </div>

        <DialogFooter>
            <DialogClose asChild>
                <Button variant="outline">Cancelar</Button>
            </DialogClose>
          <Button onClick={handleSaveAta}>
            Salvar Ata
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
