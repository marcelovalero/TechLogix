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
import { MoreHorizontal, Mail } from 'lucide-react';
import type { Task, TaskStatus } from '@/lib/types';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { GenerateEmailDialog } from './generate-email-dialog';

interface TasksTableProps {
  data: Task[];
  onUpdateTaskStatus: (taskId: string, status: TaskStatus) => void;
  onDeleteTask: (taskId: string) => void;
}

export function TasksTable({ data, onUpdateTaskStatus, onDeleteTask }: TasksTableProps) {
  const [taskToDelete, setTaskToDelete] = React.useState<Task | null>(null);
  const [emailTask, setEmailTask] = React.useState<Task | null>(null);

  const getStatusVariant = (status: Task['status']) => {
    switch (status) {
      case 'Done':
        return 'secondary';
      case 'In Progress':
        return 'default';
      default:
        return 'outline';
    }
  };

  const priorityClasses = {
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
                <TableCell className="font-medium text-foreground/90">{task.title}</TableCell>
                <TableCell>
                  <Badge
                    variant={getStatusVariant(task.status)}
                    className={cn(task.status === 'Open' ? 'bg-accent/20 text-accent border-accent/50' : '')}
                  >
                      {task.status}
                  </Badge>
                </TableCell>
                  <TableCell className={cn("font-medium", priorityClasses[task.priority])}>
                  {task.priority}
                </TableCell>
                <TableCell className="text-muted-foreground">{task.project}</TableCell>
                <TableCell className="text-muted-foreground">{task.responsible}</TableCell>
                <TableCell className="text-muted-foreground">{format(new Date(task.dueDate), 'dd/MM/yyyy')}</TableCell>
                <TableCell>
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
                      <DropdownMenuItem onClick={() => setEmailTask(task)}>
                        <Mail className="mr-2 h-4 w-4" />
                        Gerar E-mail
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onUpdateTaskStatus(task.id, 'Done')} disabled={task.status === 'Done'}>
                        Marcar como Feito
                      </DropdownMenuItem>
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
              Esta ação não pode ser desfeita e excluirá permanentemente a tarefa: "{taskToDelete?.title}".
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

      <GenerateEmailDialog 
        open={!!emailTask} 
        onOpenChange={(open) => {if(!open) setEmailTask(null)}} 
        task={emailTask} 
      />
    </>
  );
}
