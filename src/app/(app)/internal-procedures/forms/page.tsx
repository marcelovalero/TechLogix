'use client';

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function FormsPage() {
  return (
    <>
      <PageHeader title="Formulários" navId="internal-procedures" />
      <Card>
        <CardHeader>
          <CardTitle>Página em Construção</CardTitle>
          <CardDescription>
            Esta área será usada para a gestão de formulários e procedimentos padronizados.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center text-muted-foreground border-2 border-dashed rounded-lg">
            <p>Funcionalidades futuras de formulários aparecerão aqui.</p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
