'use client';

import * as React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { format } from 'date-fns';
import { Flag, MessageSquare, Users, Calendar, CheckCircle, Archive } from 'lucide-react';
import type { Task, TaskPriority, TaskStatus } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';

interface KanbanCardProps {
  task: Task;
  onView: (task: Task) => void;
  isOverlay?: boolean;
  onTaskMove: (taskId: string, newStatus: TaskStatus) => void;
  onArchiveTask: (taskId: string) => void;
}

export function KanbanCard({ task, onView, isOverlay, onTaskMove, onArchiveTask }: KanbanCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: task.id,
    data: {
      type: 'Task',
      task,
    },
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition: isDragging ? 'none' : undefined,
  };

  const priorityColors: Record<TaskPriority, string> = {
    High: 'text-red-500',
    Medium: 'text-yellow-500',
    Low: 'text-green-500',
    None: 'text-muted-foreground',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={() => {
        if (!isDragging) {
            onView(task);
        }
      }}
      className={cn(
        'bg-card p-4 rounded-lg border border-border/50 shadow-sm cursor-grab active:cursor-grabbing relative group',
        isDragging && 'opacity-50 z-50',
        isOverlay && 'shadow-2xl'
      )}
    >
      <div {...attributes} {...listeners} className="absolute inset-0" />
      
      <div className="absolute top-2 right-2 flex items-center gap-1 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
            {task.status !== 'Concluído' && (
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-green-500 hover:text-green-500 hover:bg-green-500/10" onClick={(e) => { e.stopPropagation(); onTaskMove(task.id, 'Concluído'); }}>
                                <CheckCircle className="h-5 w-5" />
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent><p>Marcar como Concluído</p></TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            )}
            {task.status === 'Concluído' && (
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground" onClick={(e) => { e.stopPropagation(); onArchiveTask(task.id); }}>
                                <Archive className="h-4 w-4" />
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent><p>Arquivar Tarefa</p></TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            )}
        </div>
      
      <div className="flex justify-between items-start">
        <h4 className="font-medium text-foreground/90 leading-tight pr-8">{task.subject}</h4>
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger>
                    <Flag className={cn("h-4 w-4 flex-shrink-0", priorityColors[task.priority])} />
                </TooltipTrigger>
                <TooltipContent>
                    <p>Priority: {task.priority}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
      </div>
      <p className="text-xs text-muted-foreground mt-1">{task.discipline.join(', ')} • {task.project}</p>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center space-x-2">
            <div className="flex items-center text-muted-foreground text-xs">
                <MessageSquare className="h-3.5 w-3.5 mr-1" /> {task.comments.length}
            </div>
            <div className="flex items-center text-muted-foreground text-xs">
                <Calendar className="h-3.5 w-3.5 mr-1" /> {format(new Date(task.date), 'MMM d')}
            </div>
        </div>
        <div className="flex -space-x-2">
            <TooltipProvider>
                {task.assignees?.map(assignee => (
                assignee && assignee.member && (
                    <Tooltip key={assignee.member.id}>
                        <TooltipTrigger>
                            <div className="relative">
                                <Avatar className="h-6 w-6 border-2 border-card">
                                    <AvatarImage src={assignee.member.avatarUrl} alt={assignee.member.name} data-ai-hint={assignee.member.avatarHint} />
                                    <AvatarFallback>{assignee.member.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                {assignee.status === 'Concluído' && (
                                    <div className="absolute -bottom-1 -right-1 bg-card rounded-full">
                                        <CheckCircle className="h-3 w-3 text-green-500" />
                                    </div>
                                )}
                            </div>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>{assignee.member.name} ({assignee.status})</p>
                        </TooltipContent>
                    </Tooltip>
                )
                ))}
            </TooltipProvider>
        </div>
      </div>
    </div>
  );
}
