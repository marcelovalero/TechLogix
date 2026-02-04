'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { tasks as initialTasks } from '@/lib/data';
import type { Task, TaskStatus, Ata } from '@/lib/types';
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

export default function LogbookPage() {
  const { toast } = useToast();
  
  // State for Tasks
  const [tasks, setTasks] = React.useState<Task[]>(initialTasks);
  const [taskToView, setTaskToView] = React.useState<Task | null>(null);
  const [taskToEdit, setTaskToEdit] = React.useState<Task | null>(null);
  const [isEditTaskOpen, setIsEditTaskOpen] = React.useState(false);
  const [taskToDelete, setTaskToDelete] = React.useState<Task | null>(null);
  const [hasTaskNotification, setHasTaskNotification] = React.useState(false);


  // State for Dialogs
  const [isWeeklyMeetingOpen, setIsWeeklyMeetingOpen] = React.useState(false);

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
    toast({
      title: taskToEdit ? 'Tarefa Atualizada' : 'Tarefa Adicionada',
      description: `A tarefa "${task.subject}" foi salva com sucesso.`,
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
      <PageHeader title="Logbook" navId="minutes">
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
      </PageHeader>
      
      <Tabs defaultValue="minhas-tarefas" className="flex-1 flex flex-col">
        <TabsList>
          <TabsTrigger value="minhas-tarefas">Minhas Tarefas</TabsTrigger>
          <TabsTrigger value="registro">Registro de Tarefas</TabsTrigger>
        </TabsList>
        <TabsContent value="minhas-tarefas" className="flex-1 -mx-4">
            <ScrollArea className="h-full">
                <div className="p-4">
                    <KanbanBoard tasks={activeTasks} onTaskMove={handleUpdateTaskStatus} onViewTask={setTaskToView} onArchiveTask={handleArchiveTask} />
                </div>
            </ScrollArea>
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

      <EditTaskDialog
        open={isEditTaskOpen}
        onOpenChange={(open) => {
            if(!open) setTaskToEdit(null);
            setIsEditTaskOpen(open);
        }}
        task={taskToEdit}
        onSave={handleSaveTask}
      />

      <WeeklyMeetingAgenda 
        open={isWeeklyMeetingOpen}
        onOpenChange={setIsWeeklyMeetingOpen}
        tasks={tasks}
        onSaveAta={(ata: Ata) => { /* Logic to save meeting minutes is now deprecated or handled elsewhere */ }}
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
