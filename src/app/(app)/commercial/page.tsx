import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CommercialPage() {
  return (
    <>
      <PageHeader title="Propostas Comerciais" navId="planning" />
      <Card>
        <CardHeader>
          <CardTitle>Página em Construção</CardTitle>
          <CardDescription>
            Esta área será usada para o pipeline de propostas comerciais.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center text-muted-foreground border-2 border-dashed rounded-lg">
            <p>Funcionalidades do pipeline de propostas aparecerão aqui.</p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
