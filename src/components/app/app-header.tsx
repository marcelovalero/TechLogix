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

const navItems = [
  { id: 'dashboard', href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'logbook', href: '/logbook', icon: BookCopy, label: 'Diário de Bordo' },
  { id: 'tasks', href: '/tasks', icon: KanbanSquare, label: 'Tarefas' },
  { id: 'team', href: '/team', icon: Users, label: 'Equipe' },
  { id: 'minutes', href: '/minutes', icon: FileText, label: 'Atas' },
  { id: 'checklists', href: '/checklists', icon: ListChecks, label: 'Checklists' },
  { id: 'history', href: '/history', icon: History, label: 'Histórico' },
];

function Logo() {
  return (
    <Link href="/dashboard" className="flex items-center gap-3 mr-4">
      <div className="w-7 h-8 flex items-center justify-center">
        <svg
          viewBox="0 0 20 23"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-auto"
        >
          <path
            d="M11.434 0.5L0 7.21739V15.6522L11.434 22.5L11.434 11.5652L11.434 0.5Z"
            fill="#6B7280"
          />
          <path
            d="M11.434 11.5652L0 15.6522L11.434 22.5L20 17.087L11.434 11.5652Z"
            fill="hsl(var(--primary))"
          />
        </svg>
      </div>
      <h2 className="font-headline text-xl font-bold text-foreground tracking-tighter" translate="no">
        Berton Hub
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
      {navItems.map((item) => (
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
                <span className="sr-only">Toggle navigation menu</span>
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
            <span className="sr-only">Toggle notifications</span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="relative h-9 w-9 rounded-full"
            >
              <Avatar className="h-9 w-9">
                <AvatarImage
                  src="https://images.unsplash.com/photo-1581092913931-158223c6a836?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxlbmdpbmVlcnxlbnwwfHx8fDE3MTI5ODcyNjV8MA&lib=rb-4.0.3&q=80&w=1080"
                  alt="Avatar do usuário"
                  data-ai-hint="engineer"
                />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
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
