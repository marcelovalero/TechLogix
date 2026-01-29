'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookCopy,
  History,
  LayoutDashboard,
  ListChecks,
  FileText,
  Users,
  KanbanSquare,
  PanelLeft,
  Bell,
  MessageCircle,
  Mail,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { teamMembers } from '@/lib/data';
import type { TeamMember, UserRole } from '@/lib/types';

const navItems = [
  { id: 'dashboard', href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'logbook', href: '/logbook', icon: BookCopy, label: 'Diário de Bordo' },
  { id: 'tasks', href: '/tasks', icon: KanbanSquare, label: 'Tarefas' },
  { id: 'team', href: '/team', icon: Users, label: 'Equipe' },
  { id: 'minutes', href: '/minutes', icon: FileText, label: 'Atas' },
  { id: 'checklists', href: '/checklists', icon: ListChecks, label: 'Checklists' },
  { id: 'history', href: '/history', icon: History, label: 'Histórico' },
  { id: 'client', href: '/client', icon: MessageCircle, label: 'Cliente' },
  { id: 'email', href: '/email', icon: Mail, label: 'E-mail' },
];

// Mock current user. In a real app, this would come from an auth context.
// TM01: Admin, TM02: Gestor, TM03: Usuário
const currentUser: TeamMember = teamMembers[0]; 

const permissions: Record<UserRole, string[]> = {
    Admin: ['dashboard', 'logbook', 'tasks', 'team', 'minutes', 'checklists', 'history', 'client', 'email'],
    Gestor: ['dashboard', 'logbook', 'tasks', 'team', 'minutes', 'checklists', 'client', 'email'],
    Usuário: ['dashboard', 'logbook', 'tasks', 'checklists'],
};

const visibleNavItems = navItems.filter(item => permissions[currentUser.role].includes(item.id));


function Logo() {
  return (
    <Link href="/dashboard" className="flex items-center gap-3 mr-4">
      <div className="w-8 h-9 flex items-center justify-center">
        <svg
          viewBox="0 0 21 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-auto"
        >
          <path 
            d="M0 0H7L21 7V17L7 24H0V0Z" 
            fill="hsl(var(--muted-foreground))" 
            opacity="0.7" 
          />
          <path 
            d="M7 4H21L14 12L21 20H7L7 4Z" 
            fill="hsl(var(--primary))"
          />
        </svg>
      </div>
      <h2 className="font-headline text-2xl font-bold tracking-tighter bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent" translate="no">
        Berton System
      </h2>
    </Link>
  );
}

function NavMenu({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();
  const Comp = isMobile ? 'div' : 'nav';

  return (
    <Comp
      className={cn(
        isMobile
          ? 'grid gap-2 text-lg font-medium'
          : 'hidden md:flex items-center gap-1 text-sm font-medium'
      )}
    >
      {isMobile && <Logo />}
      {visibleNavItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          data-nav-id={item.id}
          className={cn(
            'nav-link rounded-md px-3 py-2',
            isMobile && 'flex items-center px-4 py-3',
            pathname === item.href && 'active'
          )}
        >
          {isMobile && <item.icon className="h-5 w-5 mr-4" />}
          <span translate="no">{item.label}</span>
        </Link>
      ))}
    </Comp>
  );
}

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b border-border/40 bg-background/95 px-4 md:px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center">
        <div className="md:hidden mr-2">
            <Sheet>
            <SheetTrigger asChild>
                <Button
                variant="ghost"
                size="icon"
                className="shrink-0"
                >
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Alternar menu de navegação</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
                <NavMenu isMobile={true} />
            </SheetContent>
            </Sheet>
        </div>
        <Logo />
        <NavMenu />
      </div>

      <div className="flex w-full items-center gap-4 md:ml-auto md:w-auto justify-end">
        <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Alternar notificações</span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="relative h-9 w-9 rounded-full"
            >
              <Avatar className="h-9 w-9">
                <AvatarImage
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  data-ai-hint={currentUser.avatarHint}
                />
                <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Minha Conta ({currentUser.role})</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Perfil</DropdownMenuItem>
            <DropdownMenuItem>Configurações</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Sair</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
