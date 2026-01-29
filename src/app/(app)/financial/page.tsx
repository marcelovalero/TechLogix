import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign } from 'lucide-react';

export default function FinancialPage() {
  return (
    <>
      <PageHeader title="Gestão Financeira" navId="financial" />
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="w-6 h-6" />
            Dashboard Financeiro
          </CardTitle>
          <CardDescription>
            Módulo em desenvolvimento. Aqui você terá uma visão completa da saúde financeira dos seus projetos.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Em breve: gráficos de fluxo de caixa, controle de custos, projeções e muito mais.</p>
        </CardContent>
      </Card>
    </>
  );
}
