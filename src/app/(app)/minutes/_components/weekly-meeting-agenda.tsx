'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { v4 as uuidv4 } from 'uuid';
import type { Task, Ata } from '@/lib/types';
import { Plus, NotebookPen, Import, X } from 'lucide-react';

type AgendaItem = {
  id: string;
  title: string;
  notes: string;
  isFromTask: boolean;
  originalTask?: Task;
};

interface WeeklyMeetingAgendaProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tasks: Task[];
  onSaveAta: (ata: Ata) => void;
  onSaveTasks: (tasks: Task[]) => void;
}

export function WeeklyMeetingAgenda({ open, onOpenChange, tasks, onSaveAta, onSaveTasks }: WeeklyMeetingAgendaProps) {
  const { toast } = useToast();
  const [agendaItems, setAgendaItems] = React.useState<AgendaItem[]>([]);
  const [selectedAgendaItemId, setSelectedAgendaItemId] = React.useState<string | null>(null);
  const [newPautaInput, setNewPautaInput] = React.useState('');
  const [isImporting, setIsImporting] = React.useState(false);
  const [meetingProject, setMeetingProject] = React.useState('Reunião Semanal');

  const activeTasks = tasks.filter(t => t.status !== 'Concluído');

  const selectedAgendaItem = React.useMemo(() => {
    return agendaItems.find(item => item.id === selectedAgendaItemId);
  }, [selectedAgendaItemId, agendaItems]);

  // Load draft from localStorage when dialog opens
  React.useEffect(() => {
    if (open) {
      try {
        const draft = localStorage.getItem('weeklyAgendaDraft');
        if (draft) {
          const { items, project } = JSON.parse(draft);
          setAgendaItems(items || []);
          setMeetingProject(project || 'Reunião Semanal');
        }
      } catch (e) {
        console.error("Failed to load draft", e);
        setAgendaItems([]);
        setMeetingProject('Reunião Semanal');
      }
    }
  }, [open]);

  // Save draft to localStorage whenever it changes
  React.useEffect(() => {
    if (open) {
      try {
        const draft = JSON.stringify({ items: agendaItems, project: meetingProject });
        localStorage.setItem('weeklyAgendaDraft', draft);
      } catch (e) {
        console.error("Failed to save draft", e);
      }
    }
  }, [agendaItems, meetingProject, open]);


  const handleAddPautaItem = () => {
    if (newPautaInput.trim() === '') return;
    const newItem: AgendaItem = {
      id: `pauta-${uuidv4()}`,
      title: newPautaInput,
      notes: '',
      isFromTask: false,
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

  const handleImportTasks = (selectedTaskIds: string[]) => {
      const tasksToImport = tasks.filter(task => selectedTaskIds.includes(task.id));
      const newAgendaItems: AgendaItem[] = tasksToImport.map(task => ({
          id: `pauta-${task.id}`,
          title: task.subject,
          notes: task.summary || '',
          isFromTask: true,
          originalTask: task
      }));
      
      const existingIds = new Set(agendaItems.map(item => item.originalTask?.id));
      const uniqueNewItems = newAgendaItems.filter(item => !item.originalTask || !existingIds.has(item.originalTask.id));

      setAgendaItems(prev => [...prev, ...uniqueNewItems]);
      setIsImporting(false);
  }

  const handleSaveAtaAndTasks = () => {
      if (agendaItems.length === 0) {
          toast({ variant: "destructive", title: "Pauta vazia", description: "Adicione itens à pauta antes de salvar."});
          return;
      }
      
      const today = new Date();
      
      // 1. Create and save the meeting minute (Ata)
      const dateFormatted = format(today, "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
      let summary = `Ata de Reunião Semanal - ${dateFormatted}\n\nProjeto: ${meetingProject}\n\n--- PAUTA E ANOTAÇÕES ---\n`;
      summary += agendaItems.map(item => {
          const taskStatus = item.originalTask ? `[${item.originalTask.status}] ` : '';
          let itemSummary = `• ${taskStatus}${item.title}`;
          if (item.notes.trim()) {
              itemSummary += `\n  Anotações: ${item.notes.trim().replace(/\n/g, '\n  ')}`;
          }
          return itemSummary;
      }).join('\n\n');

      const newAta: Ata = {
        id: `ATA-AI-${uuidv4().substring(0, 8)}`,
        date: format(today, 'yyyy-MM-dd'),
        project: meetingProject,
        discipline: ['Coordenação'],
        subject: `Ata da Reunião Semanal - ${dateFormatted}`,
        summary: summary,
        responsibles: ['Equipe'],
        status: 'Concluído',
        isGenerated: true,
      };
      onSaveAta(newAta);

      // 2. Create tasks from agenda items with notes
      const tasksToCreate: Task[] = agendaItems
        .filter(item => item.notes.trim() !== '')
        .map(item => ({
            id: `TSK-AGENDA-${Date.now().toString().slice(-6)}-${Math.random().toString(36).substring(2, 6)}`,
            subject: `[Ata] ${item.title}`,
            summary: item.notes,
            status: 'Aberto',
            date: new Date(new Date().setDate(today.getDate() + 7)).toISOString().split('T')[0], // Due in 7 days
            project: item.originalTask?.project || meetingProject,
            discipline: item.originalTask?.discipline || ['Coordenação'],
            responsibles: item.originalTask?.responsibles || ['Equipe'],
            assignees: item.originalTask?.assignees || [],
            priority: 'Medium',
            comments: [],
        }));

    if (tasksToCreate.length > 0) {
        onSaveTasks(tasksToCreate);
    }
    
    // 3. Show confirmation and clean up
    toast({ title: 'Reunião Salva', description: `Ata da reunião e ${tasksToCreate.length} tarefa(s) foram criadas.` });
    localStorage.removeItem('weeklyAgendaDraft');
    onOpenChange(false);
  }
  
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
          <div className="flex items-center gap-4 pt-1">
            <DialogDescription>{format(new Date(), "EEEE, dd 'de' MMMM 'de' yyyy", { locale: ptBR })}</DialogDescription>
            <div className="flex items-center gap-2">
                <Label htmlFor="meeting-project" className="text-sm text-muted-foreground">Projeto:</Label>
                <Input id="meeting-project" value={meetingProject} onChange={(e) => setMeetingProject(e.target.value)} className="h-8 w-48 bg-card/50" />
            </div>
          </div>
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
                        {item.isFromTask && item.originalTask && <p className="text-xs text-muted-foreground">{item.originalTask.project}</p>}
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
            <Button variant="outline">Fechar</Button>
          </DialogClose>
          <Button onClick={handleSaveAtaAndTasks}>Salvar como Ata</Button>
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
