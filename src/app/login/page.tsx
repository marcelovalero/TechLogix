import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

function Logo() {
  return (
    <div className="flex items-center justify-center gap-3 mb-4">
      <div className="w-12 h-14 flex items-center justify-center">
        <svg viewBox="0 0 52 62" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto">
          <path d="M0 29V0H21.5C38.5 0 45.5 6.5 45.5 14.5C45.5 22.5 38.5 29 21.5 29H0Z" fill="hsl(var(--muted-foreground))" fillOpacity="0.7"/>
          <path d="M9.5 33H24C41.1667 33 51.5 40.6667 51.5 50C51.5 59.3333 41.1667 62 24 62H0V33H9.5Z" fill="hsl(var(--logo-red))"/>
        </svg>
      </div>
       <h2 className="font-headline text-4xl font-bold tracking-tighter text-[hsl(var(--logo-red))] [text-shadow:0_0_8px_hsl(var(--logo-red)/.7)]" translate="no">
        Berton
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
