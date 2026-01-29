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
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { AIIntegration, AIIntegrationStatus } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface AIIntegrationsTableProps {
  integrations: AIIntegration[];
  onEdit: (integration: AIIntegration) => void;
  onStatusChange: (id: string, status: AIIntegrationStatus) => void;
}

export function AIIntegrationsTable({ integrations, onEdit, onStatusChange }: AIIntegrationsTableProps) {
  const { toast } = useToast();

  const handleStatusChange = (id: string, checked: boolean) => {
    const newStatus = checked ? 'active' : 'inactive';
    onStatusChange(id, newStatus);
    toast({
      title: 'Status Updated',
      description: `Integration status has been set to ${newStatus}.`,
    });
  };
  
  const getStatusVariant = (status: AIIntegrationStatus) => {
    return status === 'active' ? 'secondary' : 'outline';
  }

  return (
    <div className="rounded-md border border-border/50">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Access Method</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {integrations.map((integration) => (
            <TableRow key={integration.id}>
              <TableCell className="font-medium">{integration.name}</TableCell>
              <TableCell className="text-muted-foreground">{integration.type}</TableCell>
              <TableCell className="text-muted-foreground">
                <Badge variant="outline">{integration.accessMethod.toUpperCase()}</Badge>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                   <Switch
                    checked={integration.status === 'active'}
                    onCheckedChange={(checked) => handleStatusChange(integration.id, checked)}
                    aria-label={`Toggle status for ${integration.name}`}
                  />
                  <Badge variant={getStatusVariant(integration.status)}>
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
                      Edit Configuration
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive focus:text-destructive">
                      Remove Integration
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
