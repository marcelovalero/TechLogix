'use client';

import * as React from 'react';
import {
  DndContext,
  closestCorners,
  useSensor,
  useSensors,
  PointerSensor,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
} from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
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

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id.toString();
    const overId = over.id.toString();
    
    const activeContainerId = findContainer(activeId);
    let overContainerId = findContainer(overId);
    if(!overContainerId) {
        overContainerId = overId;
    }

    if (
      !activeContainerId ||
      !overContainerId ||
      activeContainerId === overContainerId
    ) {
      return;
    }

    // Call callback to update parent state
    onTaskMove(activeId, overContainerId as TaskStatus);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const activeId = active.id.toString();
    const overId = over.id.toString();

    const activeContainerId = findContainer(activeId);
    let overContainerId = taskContainers.has(overId) ? overId : findContainer(overId);

    if (!activeContainerId || !overContainerId) return;

    if (activeContainerId === overContainerId) {
        // Reorder within the same column
        setTaskContainers(prev => {
            const newContainers = new Map(prev);
            const container = newContainers.get(activeContainerId);
            if(!container) return prev;

            const oldIndex = container.tasks.findIndex(t => t.id === activeId);
            const newIndex = container.tasks.findIndex(t => t.id === overId);
            
            if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
                container.tasks = arrayMove(container.tasks, oldIndex, newIndex);
            }
            return newContainers;
        });
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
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
