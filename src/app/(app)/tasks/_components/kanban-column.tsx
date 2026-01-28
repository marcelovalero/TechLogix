'use client';

import * as React from 'react';
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Task } from '@/lib/types';
import { KanbanCard } from './kanban-card';
import { cn } from '@/lib/utils';

interface KanbanColumnProps {
  id: string;
  title: string;
  tasks: Task[];
}

export function KanbanColumn({ id, title, tasks }: KanbanColumnProps) {
  const { setNodeRef } = useSortable({ id });

  const taskIds = React.useMemo(() => tasks.map(task => task.id), [tasks]);

  return (
    <div
      ref={setNodeRef}
      className="w-80 flex-shrink-0"
    >
      <div className="bg-card/50 rounded-lg">
        <div className="p-4 border-b border-border/50">
          <h3 className="font-semibold text-lg flex items-center justify-between">
            {title}
            <span className="text-sm font-normal text-muted-foreground bg-secondary h-6 w-6 flex items-center justify-center rounded-full">
                {tasks.length}
            </span>
          </h3>
        </div>
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          <div className="p-2 space-y-2 min-h-[50px]">
            {tasks.map(task => (
              <KanbanCard key={task.id} task={task} />
            ))}
          </div>
        </SortableContext>
      </div>
    </div>
  );
}
