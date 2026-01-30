'use client';

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ListChecks } from 'lucide-react';

export default function ChecklistsPage() {
  return (
    <>
      <PageHeader title="Checklists" navId="checklists" />
      <Card>
        <CardHeader>
          <CardTitle>Checklists de Disciplinas</CardTitle>
          <CardDescription>
            Gerencie e utilize checklists padronizados para cada disciplina do projeto.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center h-64 text-center text-muted-foreground border-2 border-dashed border-border rounded-lg">
            <ListChecks className="w-16 h-16 mb-4" />
            <h3 className="text-xl font-semibold">Funcionalidade em Desenvolvimento</h3>
            <p>A área de checklists está sendo preparada. Em breve você poderá criar e gerenciar seus checklists aqui.</p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
