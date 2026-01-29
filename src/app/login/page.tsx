import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

function Logo() {
  return (
    <div className="flex items-center justify-center gap-3 mb-4">
      <div className="w-8 h-9 flex items-center justify-center">
        <svg viewBox="0 0 21 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto">
          <path d="M0 0H7L21 7V17L7 24H0V0Z" fill="hsl(var(--muted-foreground))" opacity="0.7" />
          <path d="M7 4H21L14 12L21 20H7L7 4Z" fill="hsl(var(--primary))" />
        </svg>
      </div>
       <h2 className="font-headline text-2xl font-bold tracking-tighter bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent" translate="no">
        Berton System
      </h2>
    </div>
  );
}


export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="mx-auto max-w-sm w-full">
        <CardHeader className="items-center">
          <Logo />
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>Entre com seu e-mail para acessar a plataforma.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" type="email" placeholder="seu@email.com" required />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Senha</Label>
                <Link href="#" className="ml-auto inline-block text-sm underline">
                  Esqueceu sua senha?
                </Link>
              </div>
              <Input id="password" type="password" required />
            </div>
            <Button asChild className="w-full">
              <Link href="/dashboard">Login</Link>
            </Button>
            <Button variant="outline" className="w-full">
              Login com Google
            </Button>
          </div>
          <div className="mt-4 text-center text-sm">
            Não tem uma conta?{' '}
            <Link href="#" className="underline">
              Cadastre-se
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
