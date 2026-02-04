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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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
import { MoreHorizontal, ArchiveRestore, CheckCircle } from 'lucide-react';
import type { Task, TaskStatus, TaskPriority } from '@/lib/types';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface TasksTableProps {
  data: Task[];
  onUpdateTaskStatus: (taskId: string, status: TaskStatus) => void;
  onDeleteTask: (taskId: string) => void;
  onViewTask: (task: Task) => void;
  isArchivedView?: boolean;
  onUnarchiveTask?: (taskId: string) => void;
}

export function TasksTable({ data, onUpdateTaskStatus, onDeleteTask, onViewTask, isArchivedView, onUnarchiveTask }: TasksTableProps) {
  const [taskToDelete, setTaskToDelete] = React.useState<Task | null>(null);

  const getStatusVariant = (status: Task['status']) => {
    switch (status) {
      case 'Concluído':
      case 'Arquivado':
        return 'secondary';
      case 'Em Andamento':
        return 'default';
      case 'Cancelado':
      case 'Pendente':
        return 'destructive';
      default:
        return 'outline';
    }
  };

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
            {data.map((task) => (
              <TableRow key={task.id} className="border-b-border/20">
                <TableCell className="font-medium text-foreground/90 max-w-xs truncate">
                  <span className="cursor-pointer hover:underline" onClick={() => onViewTask(task)}>
                    {task.subject}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={getStatusVariant(task.status)}
                    className={cn(task.status === 'Aberto' ? 'bg-accent/20 text-accent border-accent/50' : '')}
                  >
                      {task.status}
                  </Badge>
                </TableCell>
                  <TableCell className={cn("font-medium", priorityClasses[task.priority])}>
                  {task.priority}
                </TableCell>
                <TableCell className="text-muted-foreground">{task.project}</TableCell>
                <TableCell className="text-muted-foreground">{task.responsibles.join(', ')}</TableCell>
                <TableCell className="text-muted-foreground">{format(new Date(task.date), 'dd/MM/yyyy')}</TableCell>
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
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {isArchivedView ? (
                        <DropdownMenuItem onClick={() => onUnarchiveTask?.(task.id)}>
                            <ArchiveRestore className="mr-2 h-4 w-4" />
                            Restaurar Tarefa
                        </DropdownMenuItem>
                      ) : (
                        <DropdownMenuItem onClick={() => onUpdateTaskStatus(task.id, 'Concluído')} disabled={task.status === 'Concluído'}>
                            Marcar como Concluído
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem className="text-destructive focus:text-destructive focus:bg-destructive/10" onClick={() => setTaskToDelete(task)}>
                        Excluir Tarefa
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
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
