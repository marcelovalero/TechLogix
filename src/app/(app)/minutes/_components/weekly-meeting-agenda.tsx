'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { v4 as uuidv4 } from 'uuid';
import type { Task } from '@/lib/types';
import { Plus, NotebookPen, Import, PlusCircle, X } from 'lucide-react';
import { teamMembers } from '@/lib/data'; // for default assignee

type AgendaItem = {
  id: string;
  title: string;
  notes: string;
  isTask: boolean;
  originalTask?: Task;
};

interface WeeklyMeetingAgendaProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tasks: Task[];
  onSaveAta: (ata: Task) => void;
  onUpdateTasks: (tasks: Task[]) => void;
}

export function WeeklyMeetingAgenda({ open, onOpenChange, tasks, onSaveAta, onUpdateTasks }: WeeklyMeetingAgendaProps) {
  const { toast } = useToast();
  const [agendaItems, setAgendaItems] = React.useState<AgendaItem[]>([]);
  const [selectedAgendaItemId, setSelectedAgendaItemId] = React.useState<string | null>(null);
  const [newPautaInput, setNewPautaInput] = React.useState('');
  const [isImporting, setIsImporting] = React.useState(false);

  const activeTasks = tasks.filter(t => t.status !== 'Concluído');

  const selectedAgendaItem = React.useMemo(() => {
    return agendaItems.find(item => item.id === selectedAgendaItemId);
  }, [selectedAgendaItemId, agendaItems]);

  const handleAddPautaItem = () => {
    if (newPautaInput.trim() === '') return;
    const newItem: AgendaItem = {
      id: `pauta-${uuidv4()}`,
      title: newPautaInput,
      notes: '',
      isTask: false,
    };
    setAgendaItems(prev => [...prev, newItem]);
    setNewPautaInput('');
  };
  
  const handleUpdateNotes = (notes: string) => {
    if (!selectedAgendaItemId) return;
    setAgendaItems(prev =>
      prev.map(item =>
        item.id === selectedAgendaItemId ? { ...item, notes } : item
      )
    );
  };
  
  const handleCreateTask = () => {
    if (!selectedAgendaItem || selectedAgendaItem.isTask) {
        toast({ variant: 'destructive', title: "Isto já é uma tarefa!" });
        return;
    }

    const newTask: Task = {
        id: `TSK-${uuidv4().substring(0, 8)}`,
        subject: selectedAgendaItem.title,
        status: 'Aberto',
        priority: 'Medium',
        discipline: ['Coordenação'],
        responsibles: ['A definir'],
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 1 week from now
        project: 'Reunião Semanal',
        assignees: [teamMembers[0]],
        comments: selectedAgendaItem.notes ? [{
            id: `CM-${uuidv4()}`,
            author: teamMembers[0],
            date: new Date().toISOString(),
            text: selectedAgendaItem.notes
        }] : [],
        summary: selectedAgendaItem.notes || `Tarefa criada a partir da pauta da reunião semanal.`,
    };

    onUpdateTasks([...tasks, newTask]);

    // Update the agenda item to reflect its new task status
    setAgendaItems(prev => prev.map(item => item.id === selectedAgendaItemId ? { ...item, isTask: true, originalTask: newTask } : item));
    
    toast({ title: "Tarefa Criada!", description: `A tarefa "${newTask.subject}" foi adicionada ao Logbook.` });
  }

  const handleImportTasks = (selectedTaskIds: string[]) => {
      const tasksToImport = tasks.filter(task => selectedTaskIds.includes(task.id));
      const newAgendaItems: AgendaItem[] = tasksToImport.map(task => ({
          id: `pauta-${task.id}`,
          title: task.subject,
          notes: task.summary || '',
          isTask: true,
          originalTask: task
      }));
      
      const existingIds = new Set(agendaItems.map(item => item.originalTask?.id));
      const uniqueNewItems = newAgendaItems.filter(item => !item.originalTask || !existingIds.has(item.originalTask.id));

      setAgendaItems(prev => [...prev, ...uniqueNewItems]);
      setIsImporting(false);
  }

  const handleFinalizeMeeting = () => {
      if (agendaItems.length === 0) {
          toast({ variant: "destructive", title: "Pauta vazia", description: "Adicione itens à pauta antes de salvar a ata."});
          return;
      }
      
      const today = new Date();
      const dateFormatted = format(today, "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
      let summary = `Ata de Reunião Semanal - ${dateFormatted}\n\n`;

      summary += '--- PAUTA E ANOTAÇÕES ---\n';
      summary += agendaItems.map(item => {
          const taskStatus = item.originalTask ? `[${item.originalTask.status}] ` : '';
          let itemSummary = `• ${taskStatus}${item.title}`;
          if (item.notes.trim()) {
              itemSummary += `\n  Anotações: ${item.notes.trim().replace(/\n/g, '\n  ')}`;
          }
          return itemSummary;
      }).join('\n\n');

      const newAta: Task = {
        id: `ATA-AI-${uuidv4().substring(0, 8)}`,
        date: format(today, 'yyyy-MM-dd'),
        project: 'Reunião Semanal',
        discipline: ['Coordenação'],
        subject: `Ata da Reunião Semanal - ${dateFormatted}`,
        summary: summary,
        responsibles: ['Equipe'],
        status: 'Concluído',
        isGenerated: true,
        priority: 'Medium',
        assignees: [],
        comments: [],
    };
    
    onSaveAta(newAta);
    toast({ title: 'Reunião Finalizada', description: 'A ata foi salva com sucesso no Logbook.' });
    onOpenChange(false);
  }

  React.useEffect(() => {
    if (!open) {
      // Reset state when closing
      setAgendaItems([]);
      setSelectedAgendaItemId(null);
      setNewPautaInput('');
      setIsImporting(false);
    }
  }, [open]);
  
  React.useEffect(() => {
    if (agendaItems.length > 0 && !selectedAgendaItemId) {
      setSelectedAgendaItemId(agendaItems[0].id);
    }
    if (agendaItems.length === 0) {
        setSelectedAgendaItemId(null);
    }
  }, [agendaItems, selectedAgendaItemId]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl w-[90vw] h-[90vh] flex flex-col p-0">
        <DialogHeader className="p-4 border-b">
          <DialogTitle className="flex items-center gap-2 text-xl font-bold font-headline text-primary">
            <NotebookPen className="w-6 h-6" />
            Pauta da Reunião Semanal
          </DialogTitle>
          <DialogDescription>{format(new Date(), "EEEE, dd 'de' MMMM 'de' yyyy", { locale: ptBR })}</DialogDescription>
        </DialogHeader>
        
        <div className="flex-1 grid grid-cols-3 gap-0 overflow-hidden">
          {/* Left Column: Pauta */}
          <div className="col-span-1 flex flex-col border-r bg-card/30 overflow-hidden">
            <div className="p-4 border-b">
                <h3 className="font-semibold">Pauta ({agendaItems.length})</h3>
            </div>
            <ScrollArea className="flex-1">
                <div className="p-2 space-y-1">
                {agendaItems.map(item => (
                    <Card 
                        key={item.id} 
                        className={`p-3 cursor-pointer transition-colors ${selectedAgendaItemId === item.id ? 'bg-primary/10 border-primary' : 'hover:bg-muted'}`}
                        onClick={() => setSelectedAgendaItemId(item.id)}
                    >
                        <div className="flex justify-between items-start">
                            <p className="font-medium text-sm flex-1 pr-2">{item.title}</p>
                            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-destructive" onClick={(e) => { e.stopPropagation(); setAgendaItems(prev => prev.filter(i => i.id !== item.id))}}>
                                <X className="h-4 w-4"/>
                            </Button>
                        </div>
                        {item.isTask && item.originalTask && <p className="text-xs text-muted-foreground">{item.originalTask.project}</p>}
                    </Card>
                ))}
                </div>
            </ScrollArea>
            <div className="p-4 border-t space-y-2">
                <div className="flex gap-2">
                    <Input 
                        placeholder="Adicionar item à pauta..."
                        value={newPautaInput}
                        onChange={(e) => setNewPautaInput(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddPautaItem(); }}}
                    />
                    <Button size="icon" onClick={handleAddPautaItem}><Plus/></Button>
                </div>
                <Button variant="outline" className="w-full" onClick={() => setIsImporting(true)}>
                    <Import className="mr-2" />
                    Importar Tarefas do Logbook
                </Button>
            </div>
          </div>
          
          {/* Right Column: Details & Notes */}
          <div className="col-span-2 flex flex-col">
            {selectedAgendaItem ? (
                <>
                <div className="p-4 border-b">
                    <div className="flex justify-between items-center">
                        <h3 className="font-semibold text-lg">{selectedAgendaItem.title}</h3>
                        {!selectedAgendaItem.isTask && (
                             <Button size="sm" onClick={handleCreateTask}>
                                <PlusCircle className="mr-2" />
                                Criar Tarefa no Logbook
                            </Button>
                        )}
                    </div>
                     {selectedAgendaItem.originalTask && (
                        <div className="flex gap-4 text-xs text-muted-foreground mt-1">
                            <span>Projeto: {selectedAgendaItem.originalTask.project}</span>
                            <span>Status: <span className="text-foreground font-medium">{selectedAgendaItem.originalTask.status}</span></span>
                            <span>Prazo: {format(new Date(selectedAgendaItem.originalTask.date), 'dd/MM/yyyy')}</span>
                        </div>
                    )}
                </div>
                <div className="flex-1 p-4">
                    <Label htmlFor="meeting-notes">Anotações da Reunião</Label>
                    <Textarea
                        id="meeting-notes"
                        placeholder="Faça anotações sobre este item da pauta aqui..."
                        className="h-[90%] mt-2 bg-transparent border-0 focus-visible:ring-0 p-0 text-base"
                        value={selectedAgendaItem.notes}
                        onChange={(e) => handleUpdateNotes(e.target.value)}
                    />
                </div>
                </>
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                    <NotebookPen className="w-16 h-16 mb-4" />
                    <h3 className="text-lg font-semibold">Nenhum item selecionado</h3>
                    <p className="text-sm">Selecione um item da pauta para ver os detalhes e fazer anotações.</p>
                </div>
            )}
          </div>
        </div>

        <DialogFooter className="p-4 border-t">
          <DialogClose asChild>
            <Button variant="outline">Cancelar</Button>
          </DialogClose>
          <Button onClick={handleFinalizeMeeting}>Finalizar e Salvar Ata</Button>
        </DialogFooter>

         <Dialog open={isImporting} onOpenChange={setIsImporting}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Importar Tarefas para a Pauta</DialogTitle>
                    <DialogDescription>Selecione as tarefas ativas que deseja discutir na reunião.</DialogDescription>
                </DialogHeader>
                <ImportTasksContent tasks={activeTasks} onImport={handleImportTasks} />
            </DialogContent>
        </Dialog>

      </DialogContent>
    </Dialog>
  );
}

function ImportTasksContent({tasks, onImport}: {tasks: Task[], onImport: (taskIds: string[]) => void}){
    const [selectedIds, setSelectedIds] = React.useState<string[]>([]);

    const handleToggle = (taskId: string) => {
        setSelectedIds(prev => prev.includes(taskId) ? prev.filter(id => id !== taskId) : [...prev, taskId]);
    }
    
    return (
        <div className="flex flex-col gap-4">
            <ScrollArea className="h-72 border rounded-md">
                <div className="p-2 space-y-1">
                {tasks.map(task => (
                    <div key={task.id} className="flex items-center p-2 rounded-md hover:bg-muted space-x-3">
                        <Checkbox id={`import-${task.id}`} checked={selectedIds.includes(task.id)} onCheckedChange={() => handleToggle(task.id)}/>
                        <Label htmlFor={`import-${task.id}`} className="flex-1 cursor-pointer">
                            <p>{task.subject}</p>
                            <p className="text-xs text-muted-foreground">{task.project}</p>
                        </Label>
                    </div>
                ))}
                </div>
            </ScrollArea>
            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline">Cancelar</Button>
                </DialogClose>
                <Button onClick={() => onImport(selectedIds)} disabled={selectedIds.length === 0}>Importar ({selectedIds.length})</Button>
            </DialogFooter>
        </div>
    )
}
