import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail } from 'lucide-react';

export default function EmailPage() {
  return (
    <>
      <PageHeader title="Integração de E-mail" navId="email" />
      <Card>
        <CardHeader>
          <CardTitle>Conecte seu E-mail Institucional</CardTitle>
          <CardDescription>
            Integre sua conta de e-mail para visualizar e gerenciar suas mensagens diretamente no Berton System.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center text-center h-64">
            <Mail className="w-16 h-16 mb-4 text-primary" />
            <p className="mb-6 text-muted-foreground">
              Clique no botão abaixo para dar permissão e conectar sua conta de e-mail.
            </p>
            <Button size="lg" disabled>
              <Mail className="mr-2" /> Conectar Conta de E-mail
            </Button>
            <p className="mt-4 text-xs text-muted-foreground">
              (Esta é uma demonstração. A funcionalidade de conexão será implementada.)
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
