import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';

export default function UnauthorizedPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="mx-auto max-w-sm w-full text-center">
        <CardHeader>
          <div className="flex justify-center">
            <AlertTriangle className="w-12 h-12 text-destructive" />
          </div>
          <CardTitle className="text-2xl mt-4">Acesso Negado</CardTitle>
          <CardDescription>Você não tem permissão para acessar esta página.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Sua role de usuário não permite visualizar este conteúdo. Se você acredita que isso é um erro, por favor, entre em contato com o administrador do sistema.
          </p>
          <Button asChild className="w-full">
            <Link href="/dashboard">Voltar para o Dashboard</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
