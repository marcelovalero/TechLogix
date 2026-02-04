'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { tasks as initialTasks, atas as initialAtas } from '@/lib/data';
import type { Task, TaskStatus, Ata, Assignee, MeetingProcessingResult } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { PlusCircle, NotebookPen, Bell, Video } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { KanbanBoard } from './_components/kanban-board';
import { ScrollArea } from '@/components/ui/scroll-area';
import { WeeklyMeetingAgenda } from './_components/weekly-meeting-agenda';
import { EditTaskDialog } from './_components/edit-task-dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TaskDialog } from './_components/task-dialog';
import { TasksTable } from './_components/tasks-table';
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
import { MinutesTable } from './_components/minutes-table';
import { EditMinuteDialog } from './_components/edit-minute-dialog';
import { MinuteDetailsDialog } from './_components/minute-details-dialog';
import { TranscribeAudioDialog, type TranscriptionResult } from './_components/transcribe-audio-dialog';
import { BotIcon } from '@/components/icons/bot-icon';
import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';
import { teamMembers } from '@/lib/data';
import { ProcessVideoDialog } from './_components/process-video-dialog';
import { CurationView } from './_components/curation-view';

export default function LogbookPage() {
  const { toast } = useToast();
  
  // State for Tasks
  const [tasks, setTasks] = React.useState<Task[]>(initialTasks);
  const [taskToView, setTaskToView] = React.useState<Task | null>(null);
  const [taskToEdit, setTaskToEdit] = React.useState<Task | null>(null);
  const [isEditTaskOpen, setIsEditTaskOpen] = React.useState(false);
  const [taskToDelete, setTaskToDelete] = React.useState<Task | null>(null);
  const [hasTaskNotification, setHasTaskNotification] = React.useState(false);

  // State for Atas
  const [atas, setAtas] = React.useState<Ata[]>(initialAtas);
  const [ataToView, setAtaToView] = React.useState<Ata | null>(null);
  const [ataToEdit, setAtaToEdit] = React.useState<Ata | null>(null);
  const [isEditAtaOpen, setIsEditAtaOpen] = React.useState(false);
  const [isTranscribeOpen, setIsTranscribeOpen] = React.useState(false);


  // State for Dialogs and Curation
  const [isWeeklyMeetingOpen, setIsWeeklyMeetingOpen] = React.useState(false);
  const [isProcessVideoOpen, setIsProcessVideoOpen] = React.useState(false);
  const [resultForCuration, setResultForCuration] = React.useState<MeetingProcessingResult | null>(null);

  const triggerNotification = () => {
    localStorage.setItem('new-task-notification', 'true');
    window.dispatchEvent(new Event('task-notification'));
    setHasTaskNotification(true);
  };

  // Load state from localStorage on initial render
  React.useEffect(() => {
    try {
      localStorage.removeItem('new-task-notification');
      window.dispatchEvent(new Event('task-notification'));

      const storedTasks = localStorage.getItem('tasksData');
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      }
      const storedAtas = localStorage.getItem('atasData');
      if (storedAtas) {
        setAtas(JSON.parse(storedAtas));
      }
    } catch (e) {
      console.error("Failed to load data from localStorage", e);
    }
  }, []);


  // Save state to localStorage whenever it changes
  React.useEffect(() => {
    try {
      localStorage.setItem('tasksData', JSON.stringify(tasks));
    } catch (e) {
      console.error("Failed to save tasks to localStorage", e);
    }
  }, [tasks]);

  React.useEffect(() => {
    try {
      localStorage.setItem('atasData', JSON.stringify(atas));
    } catch (e) {
      console.error("Failed to save atas to localStorage", e);
    }
  }, [atas]);


  // --- Task Management ---
  const handleOpenEditTaskDialog = (task: Task | null = null) => {
    setTaskToEdit(task);
    setIsEditTaskOpen(true);
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
    triggerNotification();
  };

  const handleSaveTask = (task: Task) => {
    setTasks(prev => {
      const exists = prev.some(t => t.id === task.id);
      if (exists) {
        return prev.map(t => (t.id === task.id ? task : t));
      }
      triggerNotification();
      return [task, ...prev];
    });
    // This toast is now shown inside the CurationView
    // toast({
    //   title: taskToEdit ? 'Tarefa Atualizada' : 'Tarefa Adicionada',
    //   description: `A tarefa "${task.subject}" foi salva com sucesso.`,
    // });
  };
  
  const handleSaveTasksFromAgenda = (newTasks: Task[]) => {
    setTasks(prev => [...newTasks, ...prev]);
  };
  
  const handleUpdateTaskStatus = (taskId: string, status: TaskStatus) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status } : t));
    triggerNotification();
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
    toast({
      title: 'Tarefa Excluída',
      description: 'A tarefa foi removida com sucesso.',
    });
  };
  
  const handleArchiveTask = (taskId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'Arquivado' } : t));
    toast({ title: 'Tarefa Arquivada' });
    triggerNotification();
  };
  
  const handleUnarchiveTask = (taskId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'Aberto' } : t));
    toast({ title: 'Tarefa Restaurada' });
    triggerNotification();
  };

  // --- Ata Management ---
  const handleOpenEditAtaDialog = (ata: Ata | null = null) => {
    setAtaToEdit(ata);
    setIsEditAtaOpen(true);
  };

  const handleSaveAta = (ata: Ata) => {
    setAtas(prev => {
      const exists = prev.some(a => a.id === ata.id);
      if(exists) {
        return prev.map(a => a.id === ata.id ? ata : a);
      }
      return [ata, ...prev];
    });
  };

  const handleDeleteAta = (ataId: string) => {
    setAtas(prev => prev.filter(a => a.id !== ataId));
    toast({ title: 'Ata Excluída' });
  };
  
  const handleTranscriptionComplete = (result: TranscriptionResult, meetingTopic: string) => {
    const { summary, actionItems } = result;
    const newAta: Ata = {
      id: `ATA-AI-${uuidv4().substring(0, 8)}`,
      date: format(new Date(), 'yyyy-MM-dd'),
      project: meetingTopic,
      discipline: ['IA Gerado'],
      subject: `Ata da Reunião: ${meetingTopic}`,
      summary: summary,
      responsibles: [...new Set(actionItems.map(item => item.responsavel))],
      status: 'Informativo',
      isGenerated: true,
    };
    handleSaveAta(newAta);
    toast({ title: 'Ata Gerada por IA!', description: 'Uma nova ata foi adicionada ao seu registro.' });

    if (actionItems.length > 0) {
      const newTasks: Task[] = actionItems.map(item => {
        const responsibleMembers = teamMembers.filter(m => item.responsavel.toLowerCase().includes(m.name.toLowerCase().split(' ')[0]));
        const assignees: Assignee[] = responsibleMembers.length > 0 ? responsibleMembers.map(m => ({ member: m, status: 'Pendente' })) : [];
        let dueDate = new Date();
        const prazoMatch = item.prazo.match(/(\d+)\s*dias/i);
        if (prazoMatch) {
            dueDate.setDate(dueDate.getDate() + parseInt(prazoMatch[1], 10));
        }

        return {
          id: `TSK-AI-${uuidv4().substring(0, 8)}`,
          subject: item.tarefa,
          summary: `Tarefa gerada a partir da ata da reunião sobre "${meetingTopic}".`,
          status: 'Aberto',
          date: format(dueDate, 'yyyy-MM-dd'),
          project: newAta.project,
          discipline: [],
          responsibles: [item.responsavel],
          assignees,
          priority: 'Medium',
          comments: [],
        };
      });
      setTasks(prev => [...newTasks, ...prev]);
       toast({ title: 'Plano de Ação Criado!', description: `${newTasks.length} nova(s) tarefa(s) foram adicionadas ao Kanban.` });
    }
    setIsTranscribeOpen(false);
  };


  // --- Dialog Handlers ---
  const handleEditTaskRequest = (task: Task) => {
    setTaskToView(null);
    handleOpenEditTaskDialog(task);
  };

  const handleDeleteTaskRequest = (task: Task) => {
    setTaskToView(null);
    setTaskToDelete(task);
  };

  const activeTasks = tasks.filter(t => t.status !== 'Arquivado');
  const archivedTasks = tasks.filter(t => t.status === 'Arquivado');


  return (
    <>
      <PageHeader title="Logbook" navId="planning">
        {resultForCuration === null && (
          <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="relative rounded-full" onClick={() => setHasTaskNotification(false)}>
                {hasTaskNotification && (
                  <span className="absolute top-1 right-1 h-3 w-3 rounded-full bg-destructive border-2 border-background" />
                )}
                <Bell className="h-5 w-5" />
                <span className="sr-only">Ver notificações de tarefas</span>
              </Button>
              <Button variant="outline" onClick={() => setIsWeeklyMeetingOpen(true)}>
                <NotebookPen className="mr-2" />
                Pauta Reunião Semanal
              </Button>
              <Button onClick={() => handleOpenEditTaskDialog()}>
                  <PlusCircle className="mr-2" />
                  Nova Tarefa
              </Button>
          </div>
        )}
      </PageHeader>
      
      {resultForCuration ? (
        <CurationView 
          result={resultForCuration}
          onSaveAta={handleSaveAta}
          onSaveTask={handleSaveTask}
          onReset={() => setResultForCuration(null)}
        />
      ) : (
        <Tabs defaultValue="minhas-tarefas" className="flex-1 flex flex-col">
          <TabsList>
            <TabsTrigger value="minhas-tarefas">Minhas Tarefas</TabsTrigger>
            <TabsTrigger value="atas">Atas de Reunião</TabsTrigger>
            <TabsTrigger value="registro">Registro de Tarefas</TabsTrigger>
          </TabsList>
          <TabsContent value="minhas-tarefas" className="flex-1 -mx-4">
              <ScrollArea className="h-full">
                  <div className="p-4">
                      <KanbanBoard tasks={activeTasks} onTaskMove={handleUpdateTaskStatus} onViewTask={setTaskToView} onArchiveTask={handleArchiveTask} />
                  </div>
              </ScrollArea>
          </TabsContent>
           <TabsContent value="atas">
               <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle>Registro de Atas de Reunião</CardTitle>
                        <CardDescription>
                        Histórico de todas as atas, manuais ou geradas por IA.
                        </CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" onClick={() => setIsProcessVideoOpen(true)}>
                          <Video className="mr-2"/>
                          Processar Vídeo (IA)
                        </Button>
                        <Button variant="outline" onClick={() => setIsTranscribeOpen(true)}>
                          <BotIcon className="mr-2"/>
                          Gerar Ata de Áudio (IA)
                        </Button>
                        <Button onClick={() => handleOpenEditAtaDialog()}>
                          <PlusCircle className="mr-2"/>
                          Adicionar Ata Manual
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                      <MinutesTable 
                        data={atas}
                        onView={setAtaToView}
                        onEdit={handleOpenEditAtaDialog}
                        onDelete={handleDeleteAta}
                      />
                  </CardContent>
              </Card>
          </TabsContent>
          <TabsContent value="registro">
               <Card>
                  <CardHeader>
                      <CardTitle>Registro de Tarefas Arquivadas</CardTitle>
                      <CardDescription>
                      Histórico de tarefas que foram concluídas e arquivadas para consulta.
                      </CardDescription>
                  </CardHeader>
                  <CardContent>
                      <TasksTable 
                        data={archivedTasks} 
                        onUpdateTaskStatus={handleUpdateTaskStatus}
                        onDeleteTask={handleDeleteTask}
                        onUnarchiveTask={handleUnarchiveTask}
                        onViewTask={setTaskToView}
                        isArchivedView={true}
                      />
                  </CardContent>
              </Card>
          </TabsContent>
        </Tabs>
      )}

      {taskToView && (
        <TaskDialog
            open={!!taskToView}
            onOpenChange={(open) => !open && setTaskToView(null)}
            task={taskToView}
            onEdit={handleEditTaskRequest}
            onDelete={handleDeleteTaskRequest}
            onUpdateTask={handleUpdateTask}
            onArchiveTask={handleArchiveTask}
        />
      )}

      {ataToView && (
        <MinuteDetailsDialog
            open={!!ataToView}
            onOpenChange={(open) => !open && setAtaToView(null)}
            minute={ataToView}
        />
      )}

      <EditTaskDialog
        open={isEditTaskOpen}
        onOpenChange={(open) => {
            if(!open) setTaskToEdit(null);
            setIsEditTaskOpen(open);
        }}
        task={taskToEdit}
        onSave={handleSaveTask}
      />

       <EditMinuteDialog
        open={isEditAtaOpen}
        onOpenChange={(open) => {
            if(!open) setAtaToEdit(null);
            setIsEditAtaOpen(open);
        }}
        minute={ataToEdit}
        onSave={handleSaveAta}
      />
      
      <TranscribeAudioDialog
        open={isTranscribeOpen}
        onOpenChange={setIsTranscribeOpen}
        task={null}
        onTranscriptionComplete={handleTranscriptionComplete}
      />
      
      <ProcessVideoDialog
        open={isProcessVideoOpen}
        onOpenChange={setIsProcessVideoOpen}
        onProcessingComplete={(result) => {
          setResultForCuration(result);
          setIsProcessVideoOpen(false);
        }}
      />


      <WeeklyMeetingAgenda 
        open={isWeeklyMeetingOpen}
        onOpenChange={setIsWeeklyMeetingOpen}
        tasks={tasks}
        onSaveAta={handleSaveAta}
        onSaveTasks={handleSaveTasksFromAgenda}
      />

      <AlertDialog open={!!taskToDelete} onOpenChange={(open) => !open && setTaskToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita e excluirá permanentemente a tarefa: "{taskToDelete?.subject}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                if (taskToDelete) {
                  handleDeleteTask(taskToDelete.id);
                  setTaskToDelete(null);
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
