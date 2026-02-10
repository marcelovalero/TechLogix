'use client';

import type { FC } from 'react';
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
import type { Partner, PartnerHomologationStatus } from '@/lib/types';
import { cn } from '@/lib/utils';

interface PartnersTableProps {
  partners: Partner[];
  onEdit: (partner: Partner) => void;
}

export function PartnersTable({ partners, onEdit }: PartnersTableProps) {
    
  const statusClasses: Record<PartnerHomologationStatus, string> = {
    'Homologado': 'bg-health-good/20 text-health-good-foreground border-health-good/30',
    'Em Análise': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    'Suspenso': 'bg-health-danger/20 text-health-danger-foreground border-health-danger/30',
  };
    
  return (
    <div className="rounded-md border border-border/50">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome da Empresa</TableHead>
            <TableHead>Tipo</TableHead>
            <TableHead>CNPJ</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {partners.map((partner) => (
            <TableRow key={partner.id}>
              <TableCell className="font-medium">{partner.name}</TableCell>
              <TableCell className="text-muted-foreground">{partner.type}</TableCell>
              <TableCell className="text-muted-foreground font-mono text-xs">{partner.cnpj}</TableCell>
              <TableCell>
                <Badge className={cn(statusClasses[partner.homologationStatus])}>
                  {partner.homologationStatus}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onEdit(partner)}>
                      Editar Cadastro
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
