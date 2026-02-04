'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { BudgetItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Bot, Plus, Switch } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Switch as ShadcnSwitch } from '@/components/ui/switch';


interface BudgetItemsTableProps {
  items: BudgetItem[];
}

export function BudgetItemsTable({ items }: BudgetItemsTableProps) {
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
            <div>
                <CardTitle>Itens do Orçamento</CardTitle>
                <CardDescription>Detalhamento de todos os custos diretos do projeto.</CardDescription>
            </div>
            <div className="flex items-center gap-4">
                 <div className="flex items-center space-x-2">
                    <ShadcnSwitch id="bdi-mode" disabled />
                    <Label htmlFor="bdi-mode" className="text-sm">BDI por Item</Label>
                </div>
                <Button variant="outline" size="sm" disabled>
                    <Bot className="mr-2" />
                    Sugestão de Preços (IA)
                </Button>
                <Button size="sm">
                    <Plus className="mr-2" />
                    Adicionar Item
                </Button>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border border-border/50 max-h-[500px] overflow-y-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Código</TableHead>
                <TableHead>Descrição</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead className="text-right">Qtd.</TableHead>
                <TableHead>Unid.</TableHead>
                <TableHead className="text-right">Preço Unit.</TableHead>
                <TableHead className="text-right">Preço Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-mono text-xs">{item.code}</TableCell>
                  <TableCell className="font-medium">{item.description}</TableCell>
                  <TableCell className="text-muted-foreground">{item.category}</TableCell>
                  <TableCell className="text-right">{item.quantity}</TableCell>
                  <TableCell className="text-muted-foreground">{item.unit}</TableCell>
                  <TableCell className="text-right">{formatCurrency(item.unitPrice)}</TableCell>
                  <TableCell className="text-right font-semibold">{formatCurrency(item.totalPrice)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
