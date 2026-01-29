'use client';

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
import type { LogEntry } from '@/lib/types';

interface LogbookTableProps {
  data: LogEntry[];
}

export function LogbookTable({ data }: LogbookTableProps) {
  const getStatusVariant = (status: LogEntry['status']) => {
    switch (status) {
      case 'Done':
        return 'secondary';
      case 'Canceled':
        return 'destructive';
      case 'In Progress':
        return 'default';
      default:
        return 'outline';
    }
  };
  
  return (
    <div className="rounded-md border border-border/50">
      <Table>
        <TableHeader className="sticky top-16 bg-card z-10">
          <TableRow className="border-b-border/50">
            <TableHead>ID</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Project</TableHead>
            <TableHead>Discipline</TableHead>
            <TableHead>Responsible</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((entry) => (
            <TableRow key={entry.id} className="border-b-border/20">
              <TableCell className="font-medium text-foreground/90">{entry.id}</TableCell>
              <TableCell className="text-muted-foreground">{entry.date}</TableCell>
              <TableCell className="text-foreground/90">{entry.project}</TableCell>
              <TableCell className="text-muted-foreground">{entry.discipline}</TableCell>
              <TableCell className="text-muted-foreground">{entry.responsible}</TableCell>
              <TableCell className="text-muted-foreground">{entry.type}</TableCell>
              <TableCell>
                <Badge 
                  variant={getStatusVariant(entry.status)}
                  className={entry.status === 'Open' ? 'bg-accent/20 text-accent border-accent/50' : ''}
                >
                    {entry.status}
                </Badge>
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
                    <DropdownMenuItem>View Details</DropdownMenuItem>
                    <DropdownMenuItem>Edit Entry</DropdownMenuItem>
                    <DropdownMenuItem>Archive</DropdownMenuItem>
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
