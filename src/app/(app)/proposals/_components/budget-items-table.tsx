'use client';

import * as React from 'react';
import type { BudgetItem } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface BudgetItemsTableProps {
  items: BudgetItem[];
}

export function BudgetItemsTable({ items }: BudgetItemsTableProps) {
  const [categoryFilter, setCategoryFilter] = React.useState('all');
  const [supplierFilter, setSupplierFilter] = React.useState('');

  const suppliers = React.useMemo(() => {
    const supplierSet = new Set(items.map(item => item.supplier).filter(Boolean));
    return ['all', ...Array.from(supplierSet)];
  }, [items]);

  const categories = React.useMemo(() => {
    const categorySet = new Set(items.map(item => item.category));
    return ['all', ...Array.from(categorySet)];
  }, [items]);

  const filteredItems = items.filter(item => {
    const categoryMatch = categoryFilter === 'all' || item.category === categoryFilter;
    const supplierMatch = supplierFilter === '' || (item.supplier && item.supplier.toLowerCase().includes(supplierFilter.toLowerCase()));
    return categoryMatch && supplierMatch;
  });

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder="Filtrar por Categoria" />
          </SelectTrigger>
          <SelectContent>
            {categories.map(category => (
              <SelectItem key={category} value={category}>
                {category === 'all' ? 'Todas as Categorias' : category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input
          placeholder="Filtrar por Fornecedor..."
          value={supplierFilter}
          onChange={(e) => setSupplierFilter(e.target.value)}
          className="w-full sm:w-[200px]"
        />
      </div>
      <div className="rounded-md border border-border/50">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Cód.</TableHead>
              <TableHead>Descrição</TableHead>
              <TableHead>Fornecedor</TableHead>
              <TableHead className="text-right">Qtd.</TableHead>
              <TableHead>Un.</TableHead>
              <TableHead className="text-right">V. Unit.</TableHead>
              <TableHead className="text-right">V. Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium text-muted-foreground">{item.code}</TableCell>
                <TableCell>{item.description}</TableCell>
                <TableCell className="text-muted-foreground">{item.supplier || 'N/D'}</TableCell>
                <TableCell className="text-right">{item.quantity}</TableCell>
                <TableCell className="text-muted-foreground">{item.unit}</TableCell>
                <TableCell className="text-right">{formatCurrency(item.unitPrice)}</TableCell>
                <TableCell className="text-right font-semibold">{formatCurrency(item.totalPrice)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
