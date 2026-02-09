import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { permissions } from './config/nav';
import type { UserRole } from './lib/types';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. BYPASS DE DESENVOLVEDOR (CHAVE MESTRA)
  // Se estivermos em localhost ou se você quiser forçar o acesso total:
  const isDevelopment = process.env.NODE_ENV === 'development';
  if (isDevelopment) {
    return NextResponse.next(); // Libera tudo sem perguntas
  }

  // 2. Lógica de Produção (Só será executada quando você subir o sistema)
  const userRole = (request.cookies.get('user-role')?.value as UserRole) || 'Obra';

  if (pathname === '/login' || pathname === '/unauthorized' || pathname.startsWith('/_next')) {
    return NextResponse.next();
  }

  const userPermissions = permissions[userRole] || [];
  const isAllowed = userPermissions.some(routeId => pathname.includes(routeId));

  if (!isAllowed) {
    return NextResponse.redirect(new URL('/unauthorized', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
