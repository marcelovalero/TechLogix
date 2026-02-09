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
import { MoreHorizontal, ArchiveRestore, CheckCircle, Trash2, AlertCircle, User2, FileText, PlusCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Task, TaskStatus, TaskPriority } from '@/lib/types';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { ActionPanel } from './action-panel';
import { teamMembers } from '@/lib/data';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { PrecedenceStatus } from './precedence-status';

type DisplayStatus = 'Atrasada' | 'Urgente' | 'Em Dia' | 'Finalizado' | 'Arquivado';

const StatusBadge = ({ displayStatus, originalStatus }: { displayStatus: DisplayStatus, originalStatus: TaskStatus }) => {
  const styles: Record<DisplayStatus, string> = {
    'Atrasada': "bg-red-50 text-red-600 border-red-100",
    'Urgente': "bg-amber-100 text-amber-700 border-amber-200",
    'Em Dia': "bg-blue-100 text-blue-700 border-blue-200",
    'Finalizado': "bg-green-100 text-green-700 border-green-200",
    'Arquivado': "bg-slate-100 text-slate-500 border-slate-200",
  };
  
  const statusText = displayStatus === 'Em Dia' ? originalStatus : displayStatus;

  return <Badge className={cn('font-bold', styles[displayStatus])}>{statusText.toUpperCase()}</Badge>;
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

type ProcessedTask = Task & { displayStatus: DisplayStatus; isExternal: boolean; };

export function TasksTable({ data, onUpdateTaskStatus, onDeleteTask, onViewTask, isArchivedView, isUrgencyView, onUnarchiveTask }: TasksTableProps) {
  const [taskToDelete, setTaskToDelete] = React.useState<Task | null>(null);

  const processedAndSortedTasks = React.useMemo(() => {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const processed: ProcessedTask[] = data.map(task => {
        let displayStatus: DisplayStatus;
        if (task.status === 'Arquivado') {
            displayStatus = 'Arquivado';
        } else if (task.status === 'Concluído') {
            displayStatus = 'Finalizado';
        } else {
            const prazo = new Date(task.date);
            prazo.setHours(0, 0, 0, 0);
            const diffDays = (prazo.getTime() - hoje.getTime()) / (1000 * 60 * 60 * 24);

            if (diffDays < 0) {
                displayStatus = 'Atrasada';
            } else if (diffDays <= 2) {
                displayStatus = 'Urgente';
            } else {
                displayStatus = 'Em Dia';
            }
        }
        
        const isExternal = task.assignees.some(a => {
            const member = teamMembers.find(tm => tm.id === a.member.id);
            return member?.company !== 'Berton Engenharia';
        });

        return { ...task, displayStatus, isExternal };
    });

    if (!isUrgencyView) return processed;

    const weight: Record<DisplayStatus, number> = { 'Atrasada': 1, 'Urgente': 2, 'Em Dia': 3, 'Finalizado': 4, 'Arquivado': 5 };
    return processed.sort((a, b) => weight[a.displayStatus] - weight[b.displayStatus]);
  }, [data, isUrgencyView]);


  return (
    <>
      <div className="rounded-md border border-border/50">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow className="hover:bg-transparent">
                <TableHead className="w-[40%] text-muted-foreground font-bold py-4">DESCRIÇÃO DA TAREFA</TableHead>
                <TableHead className="text-muted-foreground font-bold">RESPONSÁVEL</TableHead>
                <TableHead className="text-muted-foreground font-bold text-center">PRAZO</TableHead>
                <TableHead className="text-muted-foreground font-bold">STATUS</TableHead>
                <TableHead className="text-muted-foreground font-bold">MOBILIZAÇÃO</TableHead>
                <TableHead className="text-right text-muted-foreground font-bold">AÇÕES</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {processedAndSortedTasks.map((task) => (
              <TableRow key={task.id} className={cn("group hover:bg-muted/50 transition-colors", task.displayStatus === 'Atrasada' && "bg-red-500/10")}>
                {/* Coluna 1: Título e Categoria */}
                <TableCell className="py-3">
                  <div className="flex items-start gap-3">
                    {/* Ícone de Origem */}
                    <div className="mt-1 flex-shrink-0">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            {task.isGenerated ? (
                              <FileText size={16} className="text-purple-400" />
                            ) : (
                              <PlusCircle size={16} className="text-blue-400" />
                            )}
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{task.isGenerated ? 'Tarefa gerada a partir de uma Ata' : 'Tarefa registrada manualmente'}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>

                    <div className="flex flex-col cursor-pointer" onClick={() => onViewTask(task)}>
                      <span className="text-sm font-semibold text-foreground leading-tight group-hover:underline flex items-center gap-2">
                        {task.displayStatus === 'Atrasada' && <AlertCircle className="text-red-500 shrink-0" size={16} />}
                        {task.subject}
                      </span>
                      <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mt-1">
                        {task.discipline.join(', ')} • {task.isGenerated ? 'ATA DE REUNIÃO' : 'LANÇAMENTO DIRETO'}
                      </span>
                    </div>
                  </div>
                </TableCell>

                {/* Coluna 2: Responsável com Indicador Interno/Externo */}
                <TableCell>
                    <div className="flex items-center gap-2">
                    <User2 size={14} className="text-slate-400" />
                    <span className="text-sm text-muted-foreground truncate max-w-28">{task.responsibles.join(', ')}</span>
                    {task.isExternal && (
                        <Badge variant="outline" className="text-[9px] border-amber-200 text-amber-600 bg-amber-50">EXT</Badge>
                    )}
                    </div>
                </TableCell>

                {/* Coluna 3: Prazo com destaque para atraso */}
                <TableCell className="text-center">
                    <span className={cn("text-sm", task.displayStatus === 'Atrasada' ? 'text-red-600 font-bold underline' : 'text-muted-foreground')}>
                        {format(new Date(task.date), 'dd/MM/yy')}
                    </span>
                </TableCell>

                {/* Coluna 4: Status (Pills Pastéis) */}
                <TableCell>
                    <StatusBadge displayStatus={task.displayStatus} originalStatus={task.status} />
                </TableCell>

                <TableCell>
                  <PrecedenceStatus task={task} />
                </TableCell>
                
                {/* Coluna 5: Botões de Ação Final */}
                <TableCell className="text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                         {isArchivedView && onUnarchiveTask ? (
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onUnarchiveTask(task.id)}>
                                <ArchiveRestore className="h-4 w-4" />
                            </Button>
                        ) : null}

                        {task.status !== 'Concluído' && task.status !== 'Arquivado' && (
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-green-600" onClick={() => onUpdateTaskStatus(task.id, 'Concluído')}>
                                <CheckCircle size={18} />
                            </Button>
                        )}

                        <ActionPanel task={task} />

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => onViewTask(task)}>Ver Detalhes</DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive focus:text-destructive focus:bg-destructive/10" onClick={() => setTaskToDelete(task)}>
                                    <Trash2 className="mr-2 h-4 w-4" /> Excluir Tarefa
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
