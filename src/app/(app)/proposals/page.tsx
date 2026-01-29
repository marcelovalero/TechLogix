import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FilePlus2 } from 'lucide-react';

export default function ProposalsPage() {
  return (
    <>
      <PageHeader title="Criação de Propostas" navId="proposals" />
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FilePlus2 className="w-6 h-6" />
            Propostas Inteligentes
          </CardTitle>
          <CardDescription>
            Módulo em desenvolvimento para criar propostas de forma contemporânea e eficiente.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Em breve: geração de propostas baseada em templates, integração com dados do projeto e envio automatizado.</p>
        </CardContent>
      </Card>
    </>
  );
}
