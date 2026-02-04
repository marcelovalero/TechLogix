import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Configurações" navId="dashboard" />
      <Card>
        <CardHeader>
          <CardTitle>Página em Construção</CardTitle>
          <CardDescription>
            Esta área será usada para as configurações gerais da conta e do sistema.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center text-muted-foreground border-2 border-dashed rounded-lg">
            <p>Funcionalidades futuras de configuração aparecerão aqui.</p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
