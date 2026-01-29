'use client';

import * as React from 'react';
import {
  DndContext,
  closestCorners,
  useSensor,
  useSensors,
  PointerSensor,
  DragEndEvent,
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
}

export function KanbanBoard({ tasks, onTaskMove }: KanbanBoardProps) {
  const [taskContainers, setTaskContainers] = React.useState<Map<string, TaskContainer>>(new Map());
  const [activeTask, setActiveTask] = React.useState<Task | null>(null);

  React.useEffect(() => {
    const columns: TaskStatus[] = ['Open', 'In Progress', 'Done'];
    const newContainers = new Map<string, TaskContainer>();
    
    columns.forEach(status => {
      newContainers.set(status, {
        id: status,
        title: status,
        tasks: tasks.filter(task => task.status === status),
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
  
  const findContainer = (taskId: string) => {
    for (const [containerId, container] of taskContainers.entries()) {
      if (container.tasks.some(task => task.id === taskId)) {
        return containerId;
      }
    }
    return null;
  };

  const handleDragStart = (event: any) => {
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
    
    const activeContainerId = findContainer(activeId);
    
    let overContainerId: string | null = null;
    if (taskContainers.has(overId)) {
      overContainerId = overId;
    } else {
      overContainerId = findContainer(overId);
    }
    
    if (!activeContainerId || !overContainerId || activeContainerId === overContainerId) {
      return;
    }
    
    onTaskMove(activeId, overContainerId as TaskStatus);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-6 pb-4">
        {Array.from(taskContainers.values()).map(container => (
          <KanbanColumn key={container.id} id={container.id} title={container.title} tasks={container.tasks} />
        ))}
      </div>
      <DragOverlay>
        {activeTask ? <KanbanCard task={activeTask} isOverlay /> : null}
      </DragOverlay>
    </DndContext>
  );
}
