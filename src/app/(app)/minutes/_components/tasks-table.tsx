'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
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
import { Button, buttonVariants } from '@/components/ui/button';
import { MoreHorizontal, ArchiveRestore, CheckCircle, Trash2 } from 'lucide-react';
import type { Task, TaskStatus, TaskPriority } from '@/lib/types';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { ActionPanel } from './action-panel';

type DisplayStatus = 'Atrasada' | 'Urgente' | 'Em Dia' | 'Finalizado';

// New StatusBadge component as requested by user logic
const StatusBadge = ({ displayStatus, originalStatus }: { displayStatus: DisplayStatus, originalStatus: TaskStatus }) => {
  const styles: Record<DisplayStatus, string> = {
    'Atrasada': "bg-red-100 text-red-700 border-red-200",
    'Urgente': "bg-amber-100 text-amber-700 border-amber-200",
    'Em Dia': "bg-blue-100 text-blue-700 border-blue-200",
    'Finalizado': "bg-green-100 text-green-700 border-green-200",
  };
  
  const statusText = displayStatus === 'Em Dia' ? originalStatus : displayStatus;

  return <Badge className={cn('font-bold', styles[displayStatus])}>{statusText}</Badge>;
};


interface TasksTableProps {
  data: Task[];
  onUpdateTaskStatus: (taskId: string, status: TaskStatus) => void;
  onDeleteTask: (taskId: string) => void;
  onViewTask: (task: Task) => void;
  isArchivedView?: boolean;
  isUrgencyView?: boolean;
  onUnarchiveTask?: (taskId: string) => void;
}

type ProcessedTask = Task & { displayStatus: DisplayStatus };

export function TasksTable({ data, onUpdateTaskStatus, onDeleteTask, onViewTask, isArchivedView, isUrgencyView, onUnarchiveTask }: TasksTableProps) {
  const [taskToDelete, setTaskToDelete] = React.useState<Task | null>(null);

  const processedAndSortedTasks = React.useMemo(() => {
    if (!isUrgencyView) return data;

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const processed: ProcessedTask[] = data.map(task => {
        if (task.status === 'Concluído' || task.status === 'Arquivado') {
            return { ...task, displayStatus: 'Finalizado' as const };
        }
        const prazo = new Date(task.date);
        prazo.setHours(0, 0, 0, 0);
        const diffDays = (prazo.getTime() - hoje.getTime()) / (1000 * 60 * 60 * 24);

        if (diffDays < 0) {
            return { ...task, displayStatus: 'Atrasada' as const };
        }
        if (diffDays <= 2) {
            return { ...task, displayStatus: 'Urgente' as const };
        }
        return { ...task, displayStatus: 'Em Dia' as const };
    });

    const weight: Record<DisplayStatus, number> = { 'Atrasada': 1, 'Urgente': 2, 'Em Dia': 3, 'Finalizado': 4 };
    return processed.sort((a, b) => weight[a.displayStatus] - weight[b.displayStatus]);
  }, [data, isUrgencyView]);

  const tasksToRender = isUrgencyView ? processedAndSortedTasks : data;

  const priorityClasses: Record<TaskPriority, string> = {
      High: 'text-red-500',
      Medium: 'text-yellow-500',
      Low: 'text-green-500',
      None: 'text-muted-foreground',
  }

  return (
    <>
      <div className="rounded-md border border-border/50">
        <Table>
          <TableHeader>
            <TableRow className="border-b-border/50">
              <TableHead>Tarefa</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Prioridade</TableHead>
              <TableHead>Projeto</TableHead>
              <TableHead>Responsável</TableHead>
              <TableHead>Prazo</TableHead>
              <TableHead>Designados</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasksToRender.map((task) => (
              <TableRow key={task.id} className={cn('border-b-border/20', isUrgencyView && (task as ProcessedTask).displayStatus === 'Atrasada' && "bg-red-500/10")}>
                <TableCell className="font-medium text-foreground/90 max-w-xs truncate">
                  <span className="cursor-pointer hover:underline" onClick={() => onViewTask(task)}>
                    {task.subject}
                  </span>
                </TableCell>
                <TableCell>
                  {isUrgencyView ? (
                    <StatusBadge displayStatus={(task as ProcessedTask).displayStatus} originalStatus={task.status} />
                  ) : (
                    <Badge variant={task.status === 'Arquivado' || task.status === 'Concluído' ? 'secondary' : 'default'}>{task.status}</Badge>
                  )}
                </TableCell>
                <TableCell className={cn("font-medium", priorityClasses[task.priority])}>
                  {task.priority}
                </TableCell>
                <TableCell className="text-muted-foreground">{task.project}</TableCell>
                <TableCell className="text-muted-foreground">{task.responsibles.join(', ')}</TableCell>
                <TableCell className={cn("text-muted-foreground", isUrgencyView && (task as ProcessedTask).displayStatus === 'Atrasada' && 'font-bold text-destructive')}>
                    {format(new Date(task.date), 'dd/MM/yyyy')}
                </TableCell>
                <TableCell>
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
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    {isUrgencyView && task.status !== 'Concluído' && <ActionPanel task={task} />}
                    
                    {isArchivedView && onUnarchiveTask ? (
                      <Tooltip>
                        <TooltipTrigger asChild>
                           <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onUnarchiveTask(task.id)}>
                            <ArchiveRestore className="h-4 w-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent><p>Restaurar Tarefa</p></TooltipContent>
                      </Tooltip>
                    ) : null}

                    {!isArchivedView && task.status !== 'Concluído' && (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-green-500 hover:text-green-500 hover:bg-green-500/10" onClick={() => onUpdateTaskStatus(task.id, 'Concluído')}>
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent><p>Marcar como Concluído</p></TooltipContent>
                      </Tooltip>
                    )}
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                         <DropdownMenuItem onClick={() => onViewTask(task)}>
                          Ver Detalhes
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive focus:text-destructive focus:bg-destructive/10" onClick={() => setTaskToDelete(task)}>
                          <Trash2 className="mr-2 h-4 w-4" />
                          Excluir Tarefa
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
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
              className={buttonVariants({ variant: "destructive" })}
              onClick={() => {
                if (taskToDelete) {
                  onDeleteTask(taskToDelete.id);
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
