import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { permissions } from '@/config/nav';
import type { UserRole } from '@/lib/types';

export function middleware(request: NextRequest) {
  // 1. Mock de Auth: Pega a role de um cookie ou assume 'Obra'
  const userRole = (request.cookies.get('user-role')?.value as UserRole) || 'Obra';
  const { pathname } = request.nextUrl;

  // 2. Exceções: Login, pasta pública e arquivos estáticos
  if (pathname === '/login' || pathname.startsWith('/_next') || pathname === '/unauthorized' || pathname === '/') {
    return NextResponse.next();
  }

  // 3. Validação baseada no nav.ts
  const allowedIds = permissions[userRole] || [];
  
  // Verifica se o caminho atual contém algum ID permitido
  const isAuthorized = allowedIds.some(id => pathname.includes(id));

  if (!isAuthorized) {
    return NextResponse.redirect(new URL('/unauthorized', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
