'use client';

import * as React from 'react';
import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';
import { toast as sonnerToast } from 'sonner';
import type { Task, Ata, SuggestedTask, TeamMember, Comment } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Plus, NotebookPen, Import, X, MoreHorizontal, FilePlus2, Trash2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { ptBR } from 'date-fns/locale';
import { teamMembers } from '@/lib/data';

type AgendaItem = {
  id: string;
  title: string;
  notes: string;
  isFromTask: boolean;
  originalTask?: Task;
};

type MeetingDraft = {
  id: string;
  name: string;
  project: string;
  items: AgendaItem[];
  createdAt: string;
};

interface WeeklyMeetingAgendaProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tasks: Task[];
  onSaveAta: (ata: Ata) => void;
  onSaveTask: (task: Task) => void;
}

const createNewDraft = (): MeetingDraft => {
  const newId = `draft-${uuidv4()}`;
  return {
    id: newId,
    name: `Pauta - ${format(new Date(), 'dd/MM/yy HH:mm')}`,
    project: 'Reunião Semanal',
    items: [],
    createdAt: new Date().toISOString(),
  };
};

const currentUser: TeamMember = teamMembers.find(m => m.id === 'TM02') ?? teamMembers[0];

export function WeeklyMeetingAgenda({ open, onOpenChange, tasks, onSaveAta, onSaveTask }: WeeklyMeetingAgendaProps) {
  const { toast } = useToast();
  const [drafts, setDrafts] = React.useState<MeetingDraft[]>([]);
  const [currentDraftId, setCurrentDraftId] = React.useState<string | null>(null);
  const [selectedAgendaItemId, setSelectedAgendaItemId] = React.useState<string | null>(null);
  const [newPautaInput, setNewPautaInput] = React.useState('');
  const [isImporting, setIsImporting] = React.useState(false);
  const [draftToDelete, setDraftToDelete] = React.useState<MeetingDraft | null>(null);
  const [isRenaming, setIsRenaming] = React.useState(false);
  const [renameInput, setRenameInput] = React.useState('');

  const activeTasks = tasks.filter(t => t.status !== 'Concluído' && t.status !== 'Arquivado');

  const currentDraft = React.useMemo(() => drafts.find(d => d.id === currentDraftId), [drafts, currentDraftId]);
  const agendaItems = currentDraft?.items ?? [];
  const selectedAgendaItem = React.useMemo(() => agendaItems.find(item => item.id === selectedAgendaItemId), [selectedAgendaItemId, agendaItems]);

  // Load drafts from localStorage on dialog open
  React.useEffect(() => {
    if (open) {
      try {
        const storedDrafts = localStorage.getItem('weeklyAgendaDrafts');
        if (storedDrafts) {
          const parsedDrafts: MeetingDraft[] = JSON.parse(storedDrafts);
          if (parsedDrafts.length > 0) {
            setDrafts(parsedDrafts);
            setCurrentDraftId(parsedDrafts[0].id);
            return;
          }
        }
      } catch (e) {
        console.error("Failed to load drafts", e);
      }
      const newDraft = createNewDraft();
      setDrafts([newDraft]);
      setCurrentDraftId(newDraft.id);
    }
  }, [open]);

  // Save drafts to localStorage whenever they change
  React.useEffect(() => {
    if (open && drafts.length > 0) {
      try {
        const sortedDrafts = [...drafts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        localStorage.setItem('weeklyAgendaDrafts', JSON.stringify(sortedDrafts));
      } catch (e) {
        console.error("Failed to save drafts", e);
      }
    } else if (open && drafts.length === 0) {
      localStorage.removeItem('weeklyAgendaDrafts');
    }
  }, [drafts, open]);
  
  // Auto-select first item in a draft
  React.useEffect(() => {
    if (currentDraft && currentDraft.items.length > 0 && !selectedAgendaItemId) {
      setSelectedAgendaItemId(currentDraft.items[0].id);
    } else if (currentDraft && !currentDraft.items.some(i => i.id === selectedAgendaItemId)) {
      setSelectedAgendaItemId(currentDraft.items.length > 0 ? currentDraft.items[0].id : null);
    }
  }, [currentDraft, selectedAgendaItemId]);

  const updateCurrentDraft = (updates: Partial<Omit<MeetingDraft, 'id' | 'createdAt'>>) => {
    setDrafts(drafts.map(d => d.id === currentDraftId ? { ...d, ...updates } : d));
  };
  
  const handleCreateDraft = () => {
    const newDraft = createNewDraft();
    setDrafts(prev => [newDraft, ...prev]);
    setCurrentDraftId(newDraft.id);
  };
  
  const handleDeleteDraft = (draftId: string) => {
    const draftIndex = drafts.findIndex(d => d.id === draftId);
    const newDrafts = drafts.filter(d => d.id !== draftId);
    setDrafts(newDrafts);
    
    if (newDrafts.length > 0) {
        const nextIndex = Math.min(draftIndex, newDrafts.length - 1);
        setCurrentDraftId(newDrafts[nextIndex].id);
    } else {
        const newDraft = createNewDraft();
        setDrafts([newDraft]);
        setCurrentDraftId(newDraft.id);
    }
  };
  
  const handleRenameDraft = () => {
    if (renameInput.trim() && currentDraft) {
      updateCurrentDraft({ name: renameInput.trim() });
      setIsRenaming(false);
    }
  };

  const handleAddPautaItem = () => {
    if (!newPautaInput.trim() || !currentDraft) return;
    const newItem: AgendaItem = { id: `pauta-${uuidv4()}`, title: newPautaInput, notes: '', isFromTask: false };
    updateCurrentDraft({ items: [...currentDraft.items, newItem] });
    setNewPautaInput('');
  };
  
  const handleUpdateNotes = (notes: string) => {
    if (!selectedAgendaItemId || !currentDraft) return;
    const newItems = currentDraft.items.map(item => item.id === selectedAgendaItemId ? { ...item, notes } : item);
    updateCurrentDraft({ items: newItems });
  };

  const handleImportTasks = (selectedTaskIds: string[]) => {
      if (!currentDraft) return;
      const tasksToImport = tasks.filter(task => selectedTaskIds.includes(task.id));
      const newAgendaItems: AgendaItem[] = tasksToImport.map(task => ({
          id: `pauta-${task.id}`,
          title: task.subject,
          notes: task.summary || '',
          isFromTask: true,
          originalTask: task
      }));
      
      const existingIds = new Set(currentDraft.items.map(item => item.originalTask?.id));
      const uniqueNewItems = newAgendaItems.filter(item => !item.originalTask || !existingIds.has(item.originalTask.id));

      updateCurrentDraft({ items: [...currentDraft.items, ...uniqueNewItems] });
      setIsImporting(false);
  };

  const handleSaveAtaAndTasks = () => {
      if (!currentDraft || agendaItems.length === 0) {
          toast({ variant: "destructive", title: "Pauta vazia", description: "Adicione itens à pauta antes de salvar."});
          return;
      }
      
      const today = new Date();
      const dateFormatted = format(today, "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
      let summary = `Ata de Reunião Semanal - ${dateFormatted}\n\nProjeto: ${currentDraft.project}\n\n--- PAUTA E ANOTAÇÕES ---\n`;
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
        project: currentDraft.project,
        discipline: ['Coordenação'],
        subject: `Ata da Reunião Semanal - ${dateFormatted}`,
        summary: summary,
        responsibles: ['Equipe'],
        status: 'Concluído',
        isGenerated: true,
      };
      onSaveAta(newAta);

      let savedTasksCount = 0;
      agendaItems.forEach(item => {
        // Only process items that have notes, as this indicates a decision or action was taken.
        if (item.notes.trim() === '') return;

        if (item.originalTask) {
          // UPDATE existing task
          const newComment: Comment = {
            id: `CM-ATA-${Date.now()}-${Math.random()}`,
            author: currentUser,
            date: today.toISOString(),
            text: `Nota da ata "${newAta.subject}": ${item.notes}`
          };
          
          const updatedTask: Task = {
            ...item.originalTask,
            comments: [...(item.originalTask.comments || []), newComment],
            referenciaAta: newAta.id
          };
          onSaveTask(updatedTask);
          savedTasksCount++;
        } else {
          // CREATE new task
          const newTask: Task = {
            id: `TSK-AGENDA-${Date.now().toString().slice(-6)}-${Math.random().toString(36).substring(2, 6)}`,
            subject: `[Ata] ${item.title}`, 
            summary: item.notes, 
            status: 'Aberto',
            date: new Date(new Date().setDate(today.getDate() + 7)).toISOString().split('T')[0],
            project: currentDraft.project,
            discipline: ['Coordenação'],
            responsibles: ['Equipe'],
            assignees: [], 
            priority: 'Medium', 
            comments: [],
            origin: 'ata',
            isGenerated: true,
            referenciaAta: newAta.id,
          };
          onSaveTask(newTask);
          savedTasksCount++;
        }
      });
    
      toast({ title: 'Reunião Salva', description: `Ata da reunião salva. ${savedTasksCount} tarefa(s) foram criadas/atualizadas.` });
      handleDeleteDraft(currentDraft.id);
      onOpenChange(false);
  };
  
  return (
    <>
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl w-[90vw] h-[90vh] flex flex-col p-0">
        <DialogHeader className="p-4 border-b">
          <DialogTitle className="flex items-center gap-2 text-xl font-bold font-headline text-primary">
            <NotebookPen className="w-6 h-6" />
            Workspace de Pautas de Reunião
          </DialogTitle>
          <DialogDescription>{format(new Date(), "EEEE, dd 'de' MMMM 'de' yyyy", { locale: ptBR })}</DialogDescription>
        </DialogHeader>
        
        <div className="flex-1 grid grid-cols-3 gap-0 overflow-hidden">
          {/* Left Column: Pauta */}
          <div className="col-span-1 flex flex-col border-r bg-card/30 overflow-hidden">
            <div className="p-4 border-b flex items-center justify-between">
                {isRenaming ? (
                     <div className="flex gap-2 w-full">
                        <Input value={renameInput} onChange={e => setRenameInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleRenameDraft()} autoFocus onBlur={() => setIsRenaming(false)} />
                        <Button size="sm" onClick={handleRenameDraft}>Salvar</Button>
                     </div>
                ) : (
                    <h3 className="font-semibold truncate pr-2">{currentDraft?.name}</h3>
                )}
                {!isRenaming && (
                    <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={handleCreateDraft}><FilePlus2 className="mr-2"/> Nova Pauta</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuLabel>Outros Rascunhos</DropdownMenuLabel>
                        {drafts.filter(d => d.id !== currentDraftId).map(draft => (
                            <DropdownMenuItem key={draft.id} onClick={() => setCurrentDraftId(draft.id)}>{draft.name}</DropdownMenuItem>
                        ))}
                        {drafts.length <= 1 && <DropdownMenuItem disabled>Nenhum outro rascunho</DropdownMenuItem>}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => { setIsRenaming(true); setRenameInput(currentDraft?.name || ''); }}>Renomear</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => setDraftToDelete(currentDraft)}>
                           <Trash2 className="mr-2"/> Excluir Pauta Atual
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                    </DropdownMenu>
                )}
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
                            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-destructive" onClick={(e) => { e.stopPropagation(); updateCurrentDraft({ items: currentDraft?.items.filter(i => i.id !== item.id) }); }}>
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
                    <Input placeholder="Adicionar item à pauta..." value={newPautaInput} onChange={(e) => setNewPautaInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddPautaItem(); }}} />
                    <Button size="icon" onClick={handleAddPautaItem}><Plus/></Button>
                </div>
                <Button variant="outline" className="w-full" onClick={() => setIsImporting(true)}>
                    <Import className="mr-2" /> Importar Tarefas do Logbook
                </Button>
            </div>
          </div>
          
          {/* Right Column: Details & Notes */}
          <div className="col-span-2 flex flex-col">
            {selectedAgendaItem ? (
                <>
                <div className="p-4 border-b flex items-center justify-between">
                    <div>
                        <h3 className="font-semibold text-lg">{selectedAgendaItem.title}</h3>
                        {selectedAgendaItem.originalTask && (
                            <div className="flex gap-4 text-xs text-muted-foreground mt-1">
                                <span>Projeto: {selectedAgendaItem.originalTask.project}</span>
                                <span>Status: <span className="text-foreground font-medium">{selectedAgendaItem.originalTask.status}</span></span>
                                <span>Prazo: {format(new Date(selectedAgendaItem.originalTask.date), 'dd/MM/yyyy')}</span>
                            </div>
                        )}
                    </div>
                    {currentDraft && (
                        <div className="flex items-center gap-2">
                            <Label htmlFor="meeting-project" className="text-sm text-muted-foreground">Projeto:</Label>
                            <Input id="meeting-project" value={currentDraft.project} onChange={(e) => updateCurrentDraft({ project: e.target.value })} className="h-8 w-48 bg-card/50" />
                        </div>
                    )}
                </div>
                <div className="flex-1 p-4">
                    <Label htmlFor="meeting-notes">Anotações da Reunião (serão transformadas em tarefas ao salvar)</Label>
                    <Textarea id="meeting-notes" placeholder="Faça anotações sobre este item da pauta aqui..." className="h-[90%] mt-2 bg-transparent border-0 focus-visible:ring-0 p-0 text-base"
                        value={selectedAgendaItem.notes} onChange={(e) => handleUpdateNotes(e.target.value)}
                    />
                </div>
                </>
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                    <NotebookPen className="w-16 h-16 mb-4" />
                    <h3 className="text-lg font-semibold">Nenhum item selecionado</h3>
                    <p className="text-sm">Selecione ou adicione um item à pauta para começar.</p>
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

    <AlertDialog open={!!draftToDelete} onOpenChange={(open) => !open && setDraftToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita e excluirá permanentemente o rascunho: "{draftToDelete?.name}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                if (draftToDelete) {
                  handleDeleteDraft(draftToDelete.id);
                  setDraftToDelete(null);
                }
              }}
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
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
