'use client';

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function RevisionHistoryPage() {
  return (
    <>
      <PageHeader title="Histórico de Conflitos" navId="project-revision" />
      <Card>
        <CardHeader>
          <CardTitle>Histórico de Revisões de Projeto</CardTitle>
          <CardDescription>
            Consulte aqui todos os conflitos e divergências encontrados em análises anteriores.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center text-muted-foreground border-2 border-dashed rounded-lg">
            <p>Nenhuma revisão encontrada. Inicie uma nova análise de pranchas.</p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
