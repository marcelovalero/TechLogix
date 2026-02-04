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
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';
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

import type { AIIntegration, AIIntegrationStatus } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface AIIntegrationsTableProps {
  integrations: AIIntegration[];
  onEdit: (integration: AIIntegration) => void;
  onStatusChange: (id: string, status: AIIntegrationStatus) => void;
  onDelete: (id: string) => void;
}

export function AIIntegrationsTable({ integrations, onEdit, onStatusChange, onDelete }: AIIntegrationsTableProps) {
  const { toast } = useToast();
  const [isAlertOpen, setIsAlertOpen] = React.useState(false);
  const [integrationToDelete, setIntegrationToDelete] = React.useState<AIIntegration | null>(null);

  const handleStatusToggle = (id: string, currentStatus: AIIntegrationStatus) => {
    let newStatus: AIIntegrationStatus = 'Inativa';
    if (currentStatus === 'Inativa') newStatus = 'Configurada';
    if (currentStatus === 'Configurada') newStatus = 'Ativa';
    if (currentStatus === 'Ativa') newStatus = 'Inativa';
    
    onStatusChange(id, newStatus);
    toast({
      title: 'Status Atualizado',
      description: `Status da integração alterado para ${newStatus}.`,
    });
  };

  const confirmDelete = (integration: AIIntegration) => {
    setIntegrationToDelete(integration);
    setIsAlertOpen(true);
  };

  const handleDelete = () => {
    if (integrationToDelete) {
      onDelete(integrationToDelete.id);
      setIsAlertOpen(false);
      setIntegrationToDelete(null);
    }
  }
  
  const statusClasses: Record<AIIntegrationStatus, string> = {
    'Ativa': 'bg-health-good/20 text-health-good-foreground border-health-good/30',
    'Configurada': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    'Inativa': 'bg-muted/50 text-muted-foreground border-border',
  };

  return (
    <>
      <div className="rounded-md border border-border/50">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Método</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {integrations.map((integration) => (
              <TableRow key={integration.id}>
                <TableCell className="font-medium">{integration.name}</TableCell>
                <TableCell className="text-muted-foreground">{integration.type}</TableCell>
                <TableCell className="text-muted-foreground">{integration.category}</TableCell>
                <TableCell className="text-muted-foreground">
                  <Badge variant="outline">{integration.accessMethod.toUpperCase()}</Badge>
                </TableCell>
                <TableCell>
                  <div 
                      onClick={() => handleStatusToggle(integration.id, integration.status)} 
                      className="cursor-pointer"
                    >
                    <Badge className={cn('capitalize', statusClasses[integration.status])}>
                      {integration.status}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onEdit(integration)}>
                        Editar Configuração
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => confirmDelete(integration)}>
                        Remover Integração
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

       <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita e excluirá permanentemente o conector "{integrationToDelete?.name}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setIntegrationToDelete(null)}>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              variant="destructive"
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
