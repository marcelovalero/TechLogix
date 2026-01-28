'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { KanbanBoard } from './_components/kanban-board';
import { tasks as initialTasks } from '@/lib/data';
import type { Task, TaskStatus } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { List, KanbanSquare, PlusCircle } from 'lucide-react';
import { TasksTable } from './_components/tasks-table';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function TasksPage() {
  const [view, setView] = React.useState<'kanban' | 'list'>('list');
  const [tasks, setTasks] = React.useState<Task[]>(initialTasks);

  const handleUpdateTaskStatus = (taskId: string, status: TaskStatus) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status } : t));
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)]">
      <PageHeader title="Tarefas">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setView(v => v === 'kanban' ? 'list' : 'kanban')}>
            {view === 'kanban' ? <List className="mr-2" /> : <KanbanSquare className="mr-2" />}
            <span>{view === 'kanban' ? 'Lista' : 'Quadro'}</span>
          </Button>
          <Button size="sm">
            <PlusCircle className="mr-2" />
            Nova Tarefa
          </Button>
        </div>
      </PageHeader>
      <ScrollArea className="flex-1">
        <div className="p-2">
          {view === 'kanban' ? (
            <KanbanBoard tasks={tasks} onTaskMove={handleUpdateTaskStatus} />
          ) : (
            <TasksTable 
              data={tasks} 
              onUpdateTaskStatus={handleUpdateTaskStatus} 
              onDeleteTask={handleDeleteTask} 
            />
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
