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
import type { FinancialProject } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ProjectProfitabilityTableProps {
  data: FinancialProject[];
}

export function ProjectProfitabilityTable({ data }: ProjectProfitabilityTableProps) {
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  return (
     <Card>
      <CardHeader>
        <CardTitle>Rentabilidade por Projeto</CardTitle>
        <CardDescription>Análise financeira individual de cada projeto em andamento.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border border-border/50">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Projeto</TableHead>
                <TableHead className="text-right">Receita</TableHead>
                <TableHead className="text-right">Custo Orçado</TableHead>
                <TableHead className="text-right">Custo Real</TableHead>
                <TableHead className="text-right">Lucro</TableHead>
                <TableHead className="text-right">Margem</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((project) => (
                <TableRow key={project.id}>
                  <TableCell className="font-medium">{project.name}</TableCell>
                  <TableCell className="text-right">{formatCurrency(project.totalRevenue)}</TableCell>
                  <TableCell className="text-right text-muted-foreground">{formatCurrency(project.budgetedCost)}</TableCell>
                  <TableCell className="text-right">{formatCurrency(project.actualCost)}</TableCell>
                  <TableCell className="text-right font-semibold">{formatCurrency(project.profit)}</TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant="outline"
                      className={cn(project.margin >= 0 ? 'text-health-good-foreground bg-health-good/20 border-health-good/30' : 'text-health-danger-foreground bg-health-danger/20 border-health-danger/30')}
                    >
                      {project.margin.toFixed(2)}%
                    </Badge>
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
