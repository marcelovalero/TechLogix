import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

function Logo() {
  return (
    <div className="flex items-center justify-center mb-4">
      <div className="w-56">
        <svg viewBox="0 0 300 62" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto">
          <path d="M21.5293 0L38.9915 0C55.4389 0 57.5193 11.2392 51.0425 18.0699C44.5658 24.9005 32.551 29.5 21.5293 29.5H0V0H21.5293Z" fill="hsl(var(--muted-foreground))"/>
          <path d="M0 32.5H21.5293C32.551 32.5 44.5658 37.0995 51.0425 43.9301C57.5193 50.7608 55.4389 62 38.9915 62H0V32.5Z" fill="hsl(var(--logo-red))"/>
          <text x="75" y="30" fontFamily="Space Grotesk, sans-serif" fontSize="28" fontWeight="bold" fill="hsl(var(--foreground))">BERTON</text>
          <rect x="75" y="37" width="160" height="2" fill="hsl(var(--foreground))"/>
          <text x="75" y="55" fontFamily="Space Grotesk, sans-serif" fontSize="12" letter-spacing="4" fill="hsl(var(--foreground))">INGENIERIA</text>
        </svg>
      </div>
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
