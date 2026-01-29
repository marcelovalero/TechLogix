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
import type { AccountEntry } from '@/lib/types';
import { ArrowDownCircle, ArrowUpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface AccountsSummaryTableProps {
  data: AccountEntry[];
}

export function AccountsSummaryTable({ data }: AccountsSummaryTableProps) {
  const getStatusVariant = (status: AccountEntry['status']) => {
    switch (status) {
      case 'Paid':
      case 'Received':
        return 'secondary';
      case 'Pending':
        return 'outline';
      case 'Overdue':
        return 'destructive';
      default:
        return 'default';
    }
  };

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Contas a Pagar & Receber</CardTitle>
        <CardDescription>Resumo das próximas movimentações financeiras.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border border-border/50 max-h-96 overflow-y-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Descrição</TableHead>
                <TableHead>Vencimento</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Valor</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell className="font-medium">{entry.description}</TableCell>
                  <TableCell className="text-muted-foreground">{entry.dueDate}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn(
                        'flex items-center gap-1 w-fit',
                        entry.type === 'Receivable'
                          ? 'text-green-400 border-green-400/50'
                          : 'text-red-400 border-red-400/50'
                      )}
                    >
                      {entry.type === 'Receivable' ? (
                        <ArrowUpCircle className="h-3 w-3" />
                      ) : (
                        <ArrowDownCircle className="h-3 w-3" />
                      )}
                      {entry.type === 'Receivable' ? 'A Receber' : 'A Pagar'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(entry.status)}>{entry.status}</Badge>
                  </TableCell>
                  <TableCell className={cn("text-right font-semibold", entry.type === 'Receivable' ? 'text-green-400' : 'text-foreground')}>
                      {formatCurrency(entry.amount)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
