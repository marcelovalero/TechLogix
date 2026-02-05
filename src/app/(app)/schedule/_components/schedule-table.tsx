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
import { Progress } from '@/components/ui/progress';
import type { ScheduleTask } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Check, MoreHorizontal, Link as LinkIcon, RotateCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { BotIcon } from '@/components/icons/bot-icon';

interface ScheduleTableProps {
  data: ScheduleTask[];
  onSetMeetingLink: (task: ScheduleTask) => void;
  onTranscribe: (task: ScheduleTask) => void;
}

const renderTaskRows = (
  tasks: ScheduleTask[],
  level = 0,
  onSetMeetingLink: (task: ScheduleTask) => void,
  onTranscribe: (task: ScheduleTask) => void
) => {
  return tasks.flatMap((task) => {
    const row = (
      <TableRow
        key={task.id}
        className={cn(
          task.isSummary && 'bg-primary/10 font-bold',
          task.isSubHeader && 'bg-yellow-400/10 text-yellow-400'
        )}
      >
        <TableCell className="text-right">{task.id}</TableCell>
        <TableCell>
          {task.progress === 100 && (
            <Check className="w-4 h-4 text-green-500 mx-auto" />
          )}
        </TableCell>
        <TableCell>{task.predecessors || ''}</TableCell>
        <TableCell style={{ paddingLeft: `${1 + level * 1.5}rem` }}>
          {task.name}
        </TableCell>
        <TableCell>{task.resource || ''}</TableCell>
        <TableCell className="text-right">{task.duration}</TableCell>
        <TableCell>{task.start}</TableCell>
        <TableCell>{task.end}</TableCell>
        <TableCell>
          <div className="flex items-center gap-2">
            <Progress value={task.progress} className="h-3" />
            <span className="text-xs text-muted-foreground w-10 text-right">
              {task.progress}%
            </span>
          </div>
        </TableCell>
        <TableCell className="text-center">
            {task.revisionCount ? (
                <div className="flex items-center gap-1 text-xs text-muted-foreground justify-center">
                    <RotateCw className="w-3 h-3"/> {task.revisionCount}
                </div>
            ) : null}
        </TableCell>
        <TableCell className="text-right">
          {!task.isSummary && !task.isSubHeader && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => onSetMeetingLink(task)}>
                  <LinkIcon className="mr-2 h-4 w-4" />
                  {task.meetingLink
                    ? 'Editar Link da Reunião'
                    : 'Adicionar Link da Reunião'}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onTranscribe(task)}>
                  <BotIcon className="mr-2 h-4 w-4" />
                  Gerar Ata da Gravação
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </TableCell>
      </TableRow>
    );

    const childrenRows = task.children
      ? renderTaskRows(task.children, level + 1, onSetMeetingLink, onTranscribe)
      : [];

    return [row, ...childrenRows];
  });
};

export function ScheduleTable({
  data,
  onSetMeetingLink,
  onTranscribe,
}: ScheduleTableProps) {
  return (
    <div className="rounded-md border border-border/50 text-sm">
      <Table>
        <TableHeader>
          <TableRow className="border-b-border/50">
            <TableHead className="w-12 text-right">Id</TableHead>
            <TableHead className="w-12"></TableHead>
            <TableHead className="w-24">Predecessoras</TableHead>
            <TableHead>Nome da Tarefa</TableHead>
            <TableHead className="w-24">Recursos</TableHead>
            <TableHead className="w-24 text-right">Duração</TableHead>
            <TableHead className="w-32">Início</TableHead>
            <TableHead className="w-32">Término</TableHead>
            <TableHead className="w-48">% Concluída</TableHead>
            <TableHead className="w-24 text-center">Revisões</TableHead>
            <TableHead className="w-20 text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {renderTaskRows(data, 0, onSetMeetingLink, onTranscribe)}
        </TableBody>
      </Table>
    </div>
  );
}
