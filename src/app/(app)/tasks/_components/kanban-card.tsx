'use client';

import * as React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { format } from 'date-fns';
import { Flag, MessageSquare, Paperclip, Users, Calendar, Mail } from 'lucide-react';
import type { Task } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { TaskDialog } from './task-dialog';
import { GenerateEmailDialog } from './generate-email-dialog';

interface KanbanCardProps {
  task: Task;
  isOverlay?: boolean;
}

export function KanbanCard({ task, isOverlay }: KanbanCardProps) {
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [isEmailDialogOpen, setIsEmailDialogOpen] = React.useState(false);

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

  const priorityColors = {
    High: 'text-red-500',
    Medium: 'text-yellow-500',
    Low: 'text-green-500',
    None: 'text-muted-foreground',
  };

  const handleEmailClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEmailDialogOpen(true);
  };

  const card = (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => {
        // Prevent dialog from opening when dragging starts
        if (!isDragging) {
            setIsDialogOpen(true);
        }
      }}
      className={cn(
        'bg-card p-4 rounded-lg border border-border/50 shadow-sm cursor-grab active:cursor-grabbing',
        isDragging && 'opacity-50 z-50',
        isOverlay && 'shadow-2xl'
      )}
    >
      <div className="flex justify-between items-start">
        <h4 className="font-medium text-foreground/90 leading-tight pr-2">{task.title}</h4>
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
      <p className="text-xs text-muted-foreground mt-1">{task.discipline} • {task.project}</p>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center space-x-2">
            <div className="flex items-center text-muted-foreground text-xs">
                <MessageSquare className="h-3.5 w-3.5 mr-1" /> {task.comments.length}
            </div>
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <button onClick={handleEmailClick} className="flex items-center text-muted-foreground text-xs hover:text-primary transition-colors">
                            <Mail className="h-3.5 w-3.5" />
                        </button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Gerar E-mail</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
            <div className="flex items-center text-muted-foreground text-xs">
                <Calendar className="h-3.5 w-3.5 mr-1" /> {format(new Date(task.dueDate), 'MMM d')}
            </div>
        </div>
        <div className="flex -space-x-2">
            <TooltipProvider>
                {task.assignees.map(assignee => (
                <Tooltip key={assignee.id}>
                    <TooltipTrigger>
                        <Avatar className="h-6 w-6 border-2 border-card">
                            <AvatarImage src={assignee.avatarUrl} alt={assignee.name} data-ai-hint={assignee.avatarHint} />
                            <AvatarFallback>{assignee.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>{assignee.name}</p>
                    </TooltipContent>
                </Tooltip>
                ))}
            </TooltipProvider>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {card}
      <TaskDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} task={task} />
      <GenerateEmailDialog open={isEmailDialogOpen} onOpenChange={setIsEmailDialogOpen} task={task} />
    </>
  );
}
