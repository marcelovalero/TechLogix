'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { tasks as initialTasks, atas as initialAtas } from '@/lib/data';
import type { Task, TaskStatus, Ata, Assignee, MeetingProcessingResult } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { PlusCircle, NotebookPen, Bell } from 'lucide-react';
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
import { BotIcon } from '@/components/icons/bot-icon';
import { ProcessVideoDialog } from './_components/process-video-dialog';
import { CurationView } from './_components/curation-view';
import { HelperTooltip } from '@/components/ui/helper-tooltip';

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
  
  // State for IA Dialogs and Curation
  const [isWeeklyMeetingOpen, setIsWeeklyMeetingOpen] = React.useState(false);
  const [isProcessVideoOpen, setIsProcessVideoOpen] = React.useState(false);
  const [ataToCure, setAtaToCure] = React.useState<Ata | null>(null);
  const [resultToCure, setResultToCure] = React.useState<MeetingProcessingResult | null>(null);
  const [liveMeetingId, setLiveMeetingId] = React.useState<string | null>(null);


  const triggerNotification = () => {
    localStorage.setItem('new-task-notification', 'true');
    window.dispatchEvent(new Event('task-notification'));
    setHasTaskNotification(true);
  };

  // Load state from localStorage on initial render
  React.useEffect(() => {
    try {
      const routeToCurationId = localStorage.getItem('routeToCuration');
      if (routeToCurationId) {
        localStorage.removeItem('routeToCuration'); // Consume it
        
        const draftKey = `draft-ata-${routeToCurationId}`;
        const draftRaw = localStorage.getItem(draftKey);

        if (draftRaw) { // This is a new analysis result from a notification
          const result = JSON.parse(draftRaw) as MeetingProcessingResult;
          setResultToCure(result);
          setLiveMeetingId(routeToCurationId); // Pass ID for saving
          localStorage.removeItem('analysis_status'); // The user has seen it, clear notification.
          return;
        }

        // This is an existing Ata to edit from the table
        const storedAtasForCuration = localStorage.getItem('atasData');
        if (storedAtasForCuration) {
          const foundAta = JSON.parse(storedAtasForCuration).find((a: Ata) => a.id === routeToCurationId);
          if (foundAta) {
            setAtaToCure(foundAta);
          }
        }
      } else {
        const analysisStatusRaw = localStorage.getItem('analysis_status');
        if (analysisStatusRaw) {
          const analysisData = JSON.parse(analysisStatusRaw);
          if (analysisData.status === 'processing' && analysisData.meetingId) {
            handleStartLiveAnalysis(analysisData.meetingId);
          }
        }
      }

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  const handleEditAtaRequest = (ata: Ata) => {
    if (ata.isGenerated) {
        setLiveMeetingId(null);
        setAtaToCure(ata);
    } else {
        handleOpenEditAtaDialog(ata);
    }
  }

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

  const handleStartLiveAnalysis = (meetingId: string) => {
    setAtaToCure(null);
    setResultToCure(null);
    setLiveMeetingId(meetingId);
  };

  const handleCurationReset = () => {
    if (liveMeetingId) {
      localStorage.removeItem(`draft-ata-${liveMeetingId}`);
    }
    setLiveMeetingId(null);
    setAtaToCure(null);
    setResultToCure(null);
  };

  // --- Dialog Handlers ---
  const handleEditTaskFromDialog = (task: Task) => {
    setTaskToView(null);
    handleOpenEditTaskDialog(task);
  };

  const handleDeleteTaskFromDialog = (task: Task) => {
    setTaskToView(null);
    setTaskToDelete(task);
  };

  const activeTasks = tasks.filter(t => t.status !== 'Arquivado');
  const archivedTasks = tasks.filter(t => t.status === 'Arquivado');


  return (
    <>
      <PageHeader title="Logbook" navId="planning">
        {ataToCure === null && liveMeetingId === null && resultToCure === null && (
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
      
      {liveMeetingId || ataToCure || resultToCure ? (
        <CurationView 
          meetingId={liveMeetingId || undefined}
          ataToEdit={ataToCure || undefined}
          result={resultToCure || undefined}
          onSaveAta={handleSaveAta}
          onSaveTask={handleSaveTask}
          onReset={handleCurationReset}
        />
      ) : (
        <Tabs defaultValue="minhas-tarefas" className="flex-1 flex flex-col">
          <TabsList>
            <TabsTrigger value="minhas-tarefas">Minhas Tarefas</TabsTrigger>
            <TabsTrigger value="logbook-geral">Logbook Geral</TabsTrigger>
            <TabsTrigger value="atas">Atas de Reunião</TabsTrigger>
            <TabsTrigger value="arquivadas">Tarefas Arquivadas</TabsTrigger>
          </TabsList>
          <TabsContent value="minhas-tarefas" className="flex-1 -mx-4">
              <ScrollArea className="h-full">
                  <div className="p-4">
                      <KanbanBoard tasks={activeTasks} onTaskMove={handleUpdateTaskStatus} onViewTask={setTaskToView} onArchiveTask={handleArchiveTask} />
                  </div>
              </ScrollArea>
          </TabsContent>
           <TabsContent value="logbook-geral">
               <Card>
                  <CardHeader>
                      <CardTitle>Logbook Geral de Tarefas</CardTitle>
                      <CardDescription>
                      Visão completa de todas as tarefas ativas, priorizadas por criticidade. Use as ações para notificar equipes e acelerar resoluções.
                      </CardDescription>
                  </CardHeader>
                  <CardContent>
                      <TasksTable 
                        data={activeTasks} 
                        onUpdateTaskStatus={handleUpdateTaskStatus}
                        onDeleteTask={handleDeleteTask}
                        onViewTask={setTaskToView}
                        isUrgencyView={true}
                      />
                  </CardContent>
              </Card>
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
                      <div className="flex gap-2 items-center">
                        <div className="flex items-center gap-2">
                            <Button onClick={() => setIsProcessVideoOpen(true)}>
                                <BotIcon className="mr-2"/>
                                Analisar com o Assistente
                            </Button>
                            <HelperTooltip content="Você pode continuar trabalhando em outras abas. O Berton te avisará assim que a IA terminar de organizar a ata e as tarefas." side="top" />
                        </div>
                        <Button variant="outline" onClick={() => handleOpenEditAtaDialog()}>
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
                        onEdit={handleEditAtaRequest}
                        onDelete={handleDeleteAta}
                      />
                  </CardContent>
              </Card>
          </TabsContent>
          <TabsContent value="arquivadas">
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
            onEdit={handleEditTaskFromDialog}
            onDelete={handleDeleteTaskFromDialog}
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
      
      <ProcessVideoDialog
        open={isProcessVideoOpen}
        onOpenChange={setIsProcessVideoOpen}
        onAnalysisStart={handleStartLiveAnalysis}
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
