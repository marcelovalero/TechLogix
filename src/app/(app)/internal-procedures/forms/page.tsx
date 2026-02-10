'use client';

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FilePlus, MoreHorizontal } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

// Mock data for forms
const formsData = [
  { id: 'FORM001', name: 'Requisição de Material', category: 'Suprimentos', version: '1.2', status: 'Ativo' },
  { id: 'FORM002', name: 'Diário de Obra', category: 'Produção', version: '2.0', status: 'Ativo' },
  { id: 'FORM003', name: 'Relatório de Não Conformidade (RNC)', category: 'Qualidade', version: '1.5', status: 'Ativo' },
  { id: 'FORM004', name: 'Permissão de Trabalho em Altura', category: 'Segurança', version: '1.0', status: 'Em Revisão' },
];

export default function FormsPage() {
  return (
    <>
      <PageHeader title="Formulários" navId="internal-procedures">
        <Button disabled size="sm">
            <FilePlus className="mr-2" />
            Novo Formulário
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Biblioteca de Formulários</CardTitle>
          <CardDescription>
            Central de formulários padronizados para todos os processos da empresa.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome do Formulário</TableHead>
                    <TableHead>Categoria</TableHead>
                    <TableHead>Versão</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {formsData.map((form) => (
                    <TableRow key={form.id}>
                      <TableCell className="font-medium">{form.name}</TableCell>
                      <TableCell>{form.category}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{form.version}</Badge>
                      </TableCell>
                       <TableCell>
                        <Badge variant={form.status === 'Ativo' ? 'secondary' : 'default'}>{form.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0" disabled>
                              <span className="sr-only">Open menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Preencher</DropdownMenuItem>
                            <DropdownMenuItem>Ver Histórico</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
