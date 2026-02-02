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
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';
import type { Ata, AtaStatus } from '@/lib/types';
import { BotIcon } from '@/components/icons/bot-icon';
import { cn } from '@/lib/utils';

interface MinutesTableProps {
  data: Ata[];
  onView: (minute: Ata) => void;
  onEdit: (minute: Ata) => void;
  onDelete: (minuteId: string) => void;
}

export function MinutesTable({ data, onView, onEdit, onDelete }: MinutesTableProps) {
  const getStatusVariant = (status: AtaStatus) => {
    switch (status) {
      case 'Concluído':
        return 'secondary';
      case 'Cancelado':
      case 'Pendente':
        return 'destructive';
      case 'Em Andamento':
        return 'default';
      default:
        return 'outline';
    }
  };

  return (
    <div className="rounded-md border border-border/50">
      <Table>
        <TableHeader>
          <TableRow className="border-b-border/50">
            <TableHead>ID</TableHead>
            <TableHead>Data</TableHead>
            <TableHead>Projeto</TableHead>
            <TableHead>Assunto</TableHead>
            <TableHead>Disciplinas</TableHead>
            <TableHead>Tipo</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item) => (
            <TableRow key={item.id} className="border-b-border/20">
              <TableCell className="font-medium text-foreground/90">{item.id}</TableCell>
              <TableCell className="text-muted-foreground">{item.date}</TableCell>
              <TableCell className="text-foreground/90">{item.project}</TableCell>
              <TableCell
                className="text-foreground/90 max-w-xs truncate cursor-pointer hover:underline"
                onClick={() => onView(item)}
              >
                <div className="flex items-center gap-2">
                    {item.isGenerated && <BotIcon className="w-4 h-4 text-primary" />}
                    {item.subject}
                </div>
              </TableCell>
              <TableCell className="text-muted-foreground max-w-[200px] truncate">
                {item.discipline.join(', ')}
              </TableCell>
              <TableCell className="text-muted-foreground">{item.type}</TableCell>
              <TableCell>
                <Badge
                  variant={getStatusVariant(item.status)}
                  className={cn(item.status === 'Aberto' ? 'bg-accent/20 text-accent border-accent/50' : '')}
                >
                  {item.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <span className="sr-only">Abrir menu</span>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onView(item)}>Ver Detalhes</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEdit(item)}>Editar Ata</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDelete(item.id)} className="text-destructive">
                      Excluir
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
