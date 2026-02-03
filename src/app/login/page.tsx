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
          <g>
            <path d="M21.5 29.5C21.5 13.2 31 0 45.6 0H25.4C13 0 0 16.5 0 29.5H21.5Z" fill="hsl(var(--logo-gray))" />
            <path d="M0 32.5C0 45.5 13 62 25.4 62H45.6C31 62 21.5 48.8 21.5 32.5H0Z" fill="hsl(var(--logo-red))" />
          </g>
          <text x="75" y="30" fontFamily="Space Grotesk, sans-serif" fontSize="28" fontWeight="bold" fill="hsl(var(--foreground))">BERTON</text>
          <rect x="75" y="37" width="160" height="2" fill="hsl(var(--logo-red))"/>
          <text x="75" y="55" fontFamily="Space Grotesk, sans-serif" fontSize="12" letterSpacing="4" fill="hsl(var(--logo-gray))">ENGENHARIA</text>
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
