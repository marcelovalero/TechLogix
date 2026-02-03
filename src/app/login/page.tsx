import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

function Logo() {
  return (
    <div className="flex items-center justify-center mb-4">
      <div className="w-56">
        <svg viewBox="0 0 250 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto">
            <g transform="translate(0, 5)">
                <path d="M0 27.5C10.1 6.5 35.4 -3.5 54 2.5C51.5 19 33.7 30.7 0 27.5Z" fill="#9d9d9c"/>
                <path d="M0 32.5C33.7 29.3 51.5 41 54 57.5C35.4 63.5 10.1 53.5 0 32.5Z" fill="#a4202c"/>
            </g>
            <g transform="translate(70, 0)">
                <text
                    x="0" y="40"
                    fontFamily="Space Grotesk, sans-serif"
                    fontSize="38"
                    fontWeight="bold"
                    fill="hsl(var(--foreground))"
                    stroke="#6b7280"
                    strokeWidth="1"
                >
                    BERTON
                </text>
                <line x1="0" y1="52" x2="160" y2="52" stroke="#a4202c" strokeWidth="1.5"/>
                <text
                    x="0" y="70"
                    fontFamily="Space Grotesk, sans-serif"
                    fontSize="14"
                    fill="hsl(var(--foreground))"
                    stroke="#6b7280"
                    strokeWidth="0.5"
                    letterSpacing="2.5"
                >
                    ENGENHARIA
                </text>
            </g>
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
