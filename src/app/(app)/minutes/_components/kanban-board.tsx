'use client';

import * as React from 'react';
import {
  DndContext,
  closestCenter,
  useSensor,
  useSensors,
  PointerSensor,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
} from '@dnd-kit/core';
import { KanbanColumn } from './kanban-column';
import type { Task, TaskStatus } from '@/lib/types';
import { KanbanCard } from './kanban-card';

type TaskContainer = {
  id: string;
  title: TaskStatus;
  tasks: Task[];
};

interface KanbanBoardProps {
  tasks: Task[];
  onTaskMove: (taskId: string, newStatus: TaskStatus) => void;
  onViewTask: (task: Task) => void;
  onArchiveTask: (taskId: string) => void;
}

export function KanbanBoard({ tasks, onTaskMove, onViewTask, onArchiveTask }: KanbanBoardProps) {
  const [taskContainers, setTaskContainers] = React.useState<Map<string, TaskContainer>>(new Map());
  const [activeTask, setActiveTask] = React.useState<Task | null>(null);

  React.useEffect(() => {
    const columns: TaskStatus[] = ['Aberto', 'Em Andamento', 'Concluído'];
    const newContainers = new Map<string, TaskContainer>();
    
    columns.forEach(status => {
      let statusTasks = tasks.filter(task => task.status === status);

      if (status === 'Concluído') {
        // Sort by due date (as a proxy for completion date) and take the last 10
        statusTasks.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        statusTasks = statusTasks.slice(0, 10);
      }
      
      newContainers.set(status, {
        id: status,
        title: status,
        tasks: statusTasks,
      });
    });

    setTaskContainers(newContainers);
  }, [tasks]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = tasks.find(t => t.id === active.id);
    setActiveTask(task || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) {
      return;
    }
    
    const activeId = active.id.toString();
    const overId = over.id.toString();

    if (activeId === overId) {
        return;
    }

    const activeTaskData = tasks.find(t => t.id === activeId);
    if (!activeTaskData) return;

    const currentStatus = activeTaskData.status;
    
    const overIsColumn = taskContainers.has(overId);
    
    let targetStatus: TaskStatus | undefined;

    if (overIsColumn) {
        targetStatus = overId as TaskStatus;
    } else {
        const overTask = tasks.find(t => t.id === overId);
        if (overTask) {
            targetStatus = overTask.status;
        }
    }

    if (targetStatus && targetStatus !== currentStatus) {
      onTaskMove(activeId, targetStatus);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-6 pb-4">
        {Array.from(taskContainers.values()).map(container => (
          <KanbanColumn key={container.id} id={container.id} title={container.title} tasks={container.tasks} onViewTask={onViewTask} onTaskMove={onTaskMove} onArchiveTask={onArchiveTask} />
        ))}
      </div>
      <DragOverlay>
        {activeTask ? <KanbanCard task={activeTask} isOverlay onView={() => {}} onTaskMove={() => {}} onArchiveTask={() => {}} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
