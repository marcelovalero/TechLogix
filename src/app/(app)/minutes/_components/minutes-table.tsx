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
import type { Ata, AtaStatus } from '@/lib/types';
import { cn } from '@/lib/utils';
import { BotIcon } from '@/components/icons/bot-icon';

interface MinutesTableProps {
  data: Ata[];
  onViewMinute: (minute: Ata) => void;
}

export function MinutesTable({ data, onViewMinute }: MinutesTableProps) {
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
    <div className="rounded-md border border-border/50">
      <Table>
        <TableHeader>
          <TableRow className="border-b-border/50">
            <TableHead className="w-[100px]">Ata</TableHead>
            <TableHead className="w-[120px]">Data</TableHead>
            <TableHead className="w-[150px]">Disciplina</TableHead>
            <TableHead>Assunto</TableHead>
            <TableHead className="w-[200px]">Responsável</TableHead>
            <TableHead className="w-[120px]">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item) => (
            <TableRow 
              key={item.id} 
              className="border-b-border/20 cursor-pointer"
              onClick={() => onViewMinute(item)}
            >
              <TableCell className="font-medium">{item.id.split('-')[0]}</TableCell>
              <TableCell className="text-muted-foreground">{item.date}</TableCell>
              <TableCell className="text-muted-foreground flex items-center gap-2">
                {item.isGenerated && <BotIcon className="w-4 h-4 text-primary" />}
                {item.discipline}
              </TableCell>
              <TableCell className="text-foreground/90 whitespace-pre-wrap">{item.subject}</TableCell>
              <TableCell className="text-muted-foreground">{item.responsibles.join(', ')}</TableCell>
              <TableCell>
                <Badge 
                  variant={getStatusVariant(item.status)}
                  className={cn(
                      item.status === 'Informativo' && 'bg-blue-900/50 text-blue-300 border-blue-700/80 hover:bg-blue-900/70',
                      item.status === 'Pendente' && 'bg-yellow-900/50 text-yellow-300 border-yellow-700/80 hover:bg-yellow-900/70',
                      item.status === 'Concluído' && 'bg-green-900/50 text-green-300 border-green-700/80 hover:bg-green-900/70'
                  )}
                >
                    {item.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
