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
import { Button } from '@/components/ui/button';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import type { Ata, AtaStatus } from '@/lib/types';
import { BotIcon } from '@/components/icons/bot-icon';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

interface MinutesTableProps {
  data: Ata[];
  onView: (item: Ata) => void;
  onEdit: (item: Ata) => void;
  onDelete: (itemId: string) => void;
}

export function MinutesTable({ data, onView, onEdit, onDelete }: MinutesTableProps) {
  const [itemToDelete, setItemToDelete] = React.useState<Ata | null>(null);

  const getStatusVariant = (status: AtaStatus) => {
    switch (status) {
      case 'Concluído':
        return 'secondary';
      case 'Pendente':
        return 'destructive';
      case 'Informativo':
        return 'default';
      default:
        return 'outline';
    }
  };

  return (
    <TooltipProvider>
      <div className="rounded-md border border-border/50">
        <Table>
          <TableHeader>
            <TableRow className="border-b-border/50">
              <TableHead>ID</TableHead>
              <TableHead>Data</TableHead>
              <TableHead>Projeto</TableHead>
              <TableHead>Assunto</TableHead>
              <TableHead>Disciplinas</TableHead>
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
                <TableCell>
                  <Badge
                    variant={getStatusVariant(item.status)}
                  >
                    {item.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onView(item)}>
                          <Eye className="h-4 w-4" />
                          <span className="sr-only">Ver Detalhes</span>
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent><p>Ver Detalhes</p></TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                         <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onEdit(item)}>
                          <Pencil className="h-4 w-4" />
                          <span className="sr-only">Editar Registro</span>
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent><p>Editar Registro</p></TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => setItemToDelete(item)}>
                          <Trash2 className="h-4 w-4" />
                           <span className="sr-only">Excluir Registro</span>
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent><p>Excluir Registro</p></TooltipContent>
                    </Tooltip>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
      <AlertDialog open={!!itemToDelete} onOpenChange={(open) => !open && setItemToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita e excluirá permanentemente o registro da ata: "{itemToDelete?.subject}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                if (itemToDelete) {
                  onDelete(itemToDelete.id);
                  setItemToDelete(null);
                }
              }}
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </TooltipProvider>
  );
}
