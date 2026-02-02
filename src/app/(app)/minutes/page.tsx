'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { tasks as initialTasks } from '@/lib/data';
import type { Task, TaskStatus } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { PlusCircle, List, KanbanSquare, NotebookPen } from 'lucide-react';
import { EditMinuteDialog } from './_components/edit-minute-dialog';
import { useToast } from '@/hooks/use-toast';
import { KanbanBoard } from './_components/kanban-board';
import { TasksTable } from './_components/tasks-table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { WeeklyMeetingAgenda } from './_components/weekly-meeting-agenda';

export default function LogbookPage() {
  const { toast } = useToast();
  const [view, setView] = React.useState<'lista' | 'quadro'>('lista');

  // Unified state for tasks
  const [tasks, setTasks] = React.useState<Task[]>(initialTasks);
  
  // State for dialogs
  const [taskToEdit, setTaskToEdit] = React.useState<Partial<Task> | null>(null);
  const [isEditOpen, setIsEditOpen] = React.useState(false);
  const [isWeeklyMeetingOpen, setIsWeeklyMeetingOpen] = React.useState(false);

  React.useEffect(() => {
    try {
      const storedMinutes = JSON.parse(localStorage.getItem('generatedMinutes') || '[]');
      const allTasks = [...initialTasks];
      const taskIds = new Set(allTasks.map(t => t.id));
      
      for (const stored of storedMinutes) {
        if (!taskIds.has(stored.id)) {
            // Adapt stored Ata to new Task format
            const newTask: Task = {
                ...stored,
                subject: stored.subject || 'Ata Gerada por IA',
                priority: 'Medium',
                assignees: [],
                comments: stored.summary ? [{
                    id: `comment-${stored.id}`,
                    author: teamMembers[0],
                    date: stored.date,
                    text: stored.summary,
                }] : []
            };
          allTasks.push(newTask);
          taskIds.add(newTask.id);
        }
      }
      const sortedTasks = allTasks.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setTasks(sortedTasks);
    } catch (e) {
      console.error("Failed to load items from localStorage", e);
      setTasks(initialTasks);
    }
  }, []);

  const handleOpenEditDialog = (task: Partial<Task> | null = null) => {
    setTaskToEdit(task);
    setIsEditOpen(true);
  };
  
  const handleSaveTask = (task: Task) => {
    setTasks(prev => {
      const exists = prev.some(t => t.id === task.id);
      if (exists) {
        return prev.map(t => t.id === task.id ? task : t);
      }
      return [task, ...prev].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    });
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
    toast({
        title: 'Tarefa Excluída',
        description: 'O registro foi removido do logbook.'
    });
  };

  const handleUpdateTaskStatus = (taskId: string, status: TaskStatus) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status } : t));
  };

  return (
    <>
      <PageHeader title="Logbook" navId="minutes">
        <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setView('lista')} data-active={view === 'lista'}>
                <List className="mr-2" />
                <span>Lista</span>
            </Button>
            <Button variant="outline" size="sm" onClick={() => setView('quadro')} data-active={view === 'quadro'}>
                <KanbanSquare className="mr-2" />
                <span>Quadro</span>
            </Button>
            <Button variant="outline" size="sm" onClick={() => setIsWeeklyMeetingOpen(true)}>
              <NotebookPen className="mr-2" />
              Iniciar Reunião Semanal
            </Button>
            <Button onClick={() => handleOpenEditDialog()}>
                <PlusCircle className="mr-2" />
                Nova Tarefa
            </Button>
        </div>
      </PageHeader>
      
      {view === 'lista' && (
        <TasksTable 
          data={tasks} 
          onUpdateTaskStatus={handleUpdateTaskStatus} 
          onDeleteTask={handleDeleteTask}
          onEdit={handleOpenEditDialog}
        />
      )}
      
      {view === 'quadro' && (
        <ScrollArea className="flex-1 -m-4">
            <div className="p-4">
                <KanbanBoard tasks={tasks} onTaskMove={handleUpdateTaskStatus} />
            </div>
        </ScrollArea>
      )}

      <EditMinuteDialog
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        minute={taskToEdit}
        onSave={handleSaveTask}
      />

      <WeeklyMeetingAgenda 
        open={isWeeklyMeetingOpen}
        onOpenChange={setIsWeeklyMeetingOpen}
        tasks={tasks}
        onSaveAta={handleSaveTask}
        onUpdateTasks={setTasks}
      />
    </>
  );
}
