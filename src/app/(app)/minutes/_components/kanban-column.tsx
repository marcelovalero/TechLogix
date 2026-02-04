'use client';

import * as React from 'react';
import { useDroppable } from '@dnd-kit/core';
import type { Task, TaskStatus } from '@/lib/types';
import { KanbanCard } from './kanban-card';
import { cn } from '@/lib/utils';

interface KanbanColumnProps {
  id: string;
  title: string;
  tasks: Task[];
  onViewTask: (task: Task) => void;
  onTaskMove: (taskId: string, newStatus: TaskStatus) => void;
  onArchiveTask: (taskId: string) => void;
}

export function KanbanColumn({ id, title, tasks, onViewTask, onTaskMove, onArchiveTask }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: id,
  });

  return (
    <div
      className="w-80 flex-shrink-0"
    >
      <div className={cn("bg-card/50 rounded-lg transition-colors", isOver && "bg-accent/50")}>
        <div className="p-4 border-b border-border/50">
          <h3 className="font-semibold text-lg flex items-center justify-between">
            {title}
            <span className="text-sm font-normal text-muted-foreground bg-secondary h-6 w-6 flex items-center justify-center rounded-full">
                {tasks.length}
            </span>
          </h3>
        </div>
        <div ref={setNodeRef} className="p-2 space-y-2 min-h-[60px]">
          {tasks.map(task => (
            <KanbanCard key={task.id} task={task} onView={onViewTask} onTaskMove={onTaskMove} onArchiveTask={onArchiveTask} />
          ))}
        </div>
      </div>
    </div>
  );
}
