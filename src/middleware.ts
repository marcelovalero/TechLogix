import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // BYPASS TOTAL PARA DESENVOLVIMENTO
  // Se estiver rodando em localhost ou porta de desenvolvimento, libera tudo.
  const isDev = request.nextUrl.hostname === 'localhost' || request.nextUrl.port === '9002';
  
  if (isDev) {
    return NextResponse.next();
  }

  // Lógica de produção (mantida para o futuro)
  return NextResponse.next();
}

// Configuração para garantir que o middleware rode em todas as rotas de app
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
