'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MinutesTable } from './_components/minutes-table';
import { atas as initialAtas, tasks as initialTasks } from '@/lib/data';
import type { Ata, AtaStatus, Task, TaskStatus } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { PlusCircle, NotebookPen, KanbanSquare, Archive } from 'lucide-react';
import { MinuteDetailsDialog } from './_components/minute-details-dialog';
import { EditMinuteDialog } from './_components/edit-minute-dialog';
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

  // State for Atas (minutes)
  const [minutes, setMinutes] = React.useState<Ata[]>(initialAtas);
  const [selectedMinute, setSelectedMinute] = React.useState<Ata | null>(null);
  const [minuteToEdit, setMinuteToEdit] = React.useState<Partial<Ata> | null>(null);
  const [isEditAtaOpen, setIsEditAtaOpen] = React.useState(false);
  
  // State for Tasks
  const [tasks, setTasks] = React.useState<Task[]>(initialTasks);
  const [taskToView, setTaskToView] = React.useState<Task | null>(null);
  const [taskToEdit, setTaskToEdit] = React.useState<Task | null>(null);
  const [isEditTaskOpen, setIsEditTaskOpen] = React.useState(false);
  const [taskToDelete, setTaskToDelete] = React.useState<Task | null>(null);


  // State for Dialogs
  const [isWeeklyMeetingOpen, setIsWeeklyMeetingOpen] = React.useState(false);

  // Load state from localStorage on initial render
  React.useEffect(() => {
    try {
      localStorage.removeItem('new-task-notification');
      window.dispatchEvent(new Event('task-notification'));

      const storedMinutes = localStorage.getItem('minutesData');
      if (storedMinutes) {
        setMinutes(JSON.parse(storedMinutes));
      }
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
      localStorage.setItem('minutesData', JSON.stringify(minutes));
    } catch (e) {
      console.error("Failed to save minutes to localStorage", e);
    }
  }, [minutes]);

  React.useEffect(() => {
    try {
      localStorage.setItem('tasksData', JSON.stringify(tasks));
    } catch (e) {
      console.error("Failed to save tasks to localStorage", e);
    }
  }, [tasks]);


  // --- Ata Management ---
  const handleOpenEditAtaDialog = (minute: Partial<Ata> | null = null) => {
    setMinuteToEdit(minute);
    setIsEditAtaOpen(true);
  };
  
  const handleSaveAta = (ata: Ata) => {
    setMinutes(prev => {
      const exists = prev.some(m => m.id === ata.id);
      if (exists) {
        return prev.map(m => m.id === ata.id ? ata : m);
      }
      return [ata, ...prev];
    });
  }

  const handleDeleteAta = (minuteId: string) => {
    setMinutes(prev => prev.filter(m => m.id !== minuteId));
    toast({
        title: 'Ata Excluída',
        description: 'O registro foi removido do logbook.'
    })
  }

  // --- Task Management ---
  const handleOpenEditTaskDialog = (task: Task | null = null) => {
    setTaskToEdit(task);
    setIsEditTaskOpen(true);
  };

  const handleSaveTask = (task: Task) => {
    setTasks(prev => {
      const exists = prev.some(t => t.id === task.id);
      if (exists) {
        return prev.map(t => (t.id === task.id ? task : t));
      }
       if (!taskToEdit) { 
        localStorage.setItem('new-task-notification', 'true');
        window.dispatchEvent(new Event('task-notification'));
      }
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
  };
  
  const handleUnarchiveTask = (taskId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'Aberto' } : t));
    toast({ title: 'Tarefa Restaurada' });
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
      
      <Tabs defaultValue="quadro" className="flex-1 flex flex-col">
        <TabsList>
          <TabsTrigger value="quadro">Quadro de Tarefas</TabsTrigger>
          <TabsTrigger value="arquivadas">Tarefas Arquivadas</TabsTrigger>
        </TabsList>
        <TabsContent value="quadro" className="flex-1 -mx-4">
            <ScrollArea className="h-full">
                <div className="p-4">
                    <KanbanBoard tasks={activeTasks} onTaskMove={handleUpdateTaskStatus} onViewTask={setTaskToView} onArchiveTask={handleArchiveTask} />
                </div>
            </ScrollArea>
        </TabsContent>
        <TabsContent value="arquivadas">
             <Card>
                <CardHeader>
                    <CardTitle>Tarefas Arquivadas</CardTitle>
                    <CardDescription>
                    Histórico de tarefas que foram concluídas e arquivadas.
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


      <MinuteDetailsDialog 
        open={!!selectedMinute} 
        onOpenChange={(open) => !open && setSelectedMinute(null)}
        minute={selectedMinute}
      />
      
      <EditMinuteDialog
        open={isEditAtaOpen}
        onOpenChange={setIsEditAtaOpen}
        minute={minuteToEdit}
        onSave={handleSaveAta}
      />

      {taskToView && (
        <TaskDialog
            open={!!taskToView}
            onOpenChange={(open) => !open && setTaskToView(null)}
            task={taskToView}
            onEdit={handleEditTaskRequest}
            onDelete={handleDeleteTaskRequest}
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
