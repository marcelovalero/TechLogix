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
  ShieldCheck,
  ChevronDown,
  FilePlus2,
  BookMarked,
  GanttChartSquare,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { teamMembers } from '@/lib/data';
import type { TeamMember, UserRole } from '@/lib/types';

type NavSubItem = {
  id: string;
  href: string;
  icon: LucideIcon;
  label: string;
};

type NavItem = {
  id: string;
  href?: string;
  icon: LucideIcon;
  label: string;
  subItems?: NavSubItem[];
};

const navItems: NavItem[] = [
  { id: 'dashboard', href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'logbook', href: '/logbook', icon: BookCopy, label: 'Diário de Bordo' },
  { id: 'tasks', href: '/tasks', icon: KanbanSquare, label: 'Tarefas' },
  { id: 'schedule', href: '/schedule', icon: GanttChartSquare, label: 'Cronograma' },
  { id: 'team', href: '/team', icon: Users, label: 'Equipe' },
  { id: 'minutes', href: '/minutes', icon: FileText, label: 'Atas' },
  { 
    id: 'quality', 
    icon: ShieldCheck, 
    label: 'Qualidade', 
    subItems: [
      { id: 'checklists', href: '/checklists', icon: ListChecks, label: 'Checklists' },
      { id: 'forms', href: '/forms', icon: FilePlus2, label: 'Formulários' },
      { id: 'procedures', href: '/procedures', icon: BookMarked, label: 'Procedimentos' },
    ]
  },
  { id: 'history', href: '/history', icon: History, label: 'Histórico' },
  { id: 'client', href: '/client', icon: MessageCircle, label: 'Cliente' },
  { id: 'email', href: '/email', icon: Mail, label: 'E-mail' },
];

// Mock current user. In a real app, this would come from an auth context.
// Ex: Marcelo (Admin), Elke (Gestor), Ana (Usuário)
const currentUser: TeamMember = teamMembers[0]; 

const permissions: Record<UserRole, string[]> = {
    Admin: ['dashboard', 'logbook', 'tasks', 'schedule', 'team', 'minutes', 'quality', 'checklists', 'forms', 'procedures', 'history', 'client', 'email'],
    Gestor: ['dashboard', 'logbook', 'tasks', 'schedule', 'team', 'minutes', 'quality', 'checklists', 'forms', 'procedures', 'client', 'email'],
    Usuário: ['dashboard', 'logbook', 'tasks', 'schedule', 'quality', 'checklists'],
};

function Logo() {
  return (
    <Link href="/dashboard" className="flex items-center gap-3 mr-4">
      <div className="w-8 h-9 flex items-center justify-center">
        <svg viewBox="0 0 21 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto">
          <path d="M0 0H7L21 7V17L7 24H0V0Z" fill="hsl(var(--muted-foreground))" opacity="0.7" />
          <path d="M7 4H21L14 12L21 20H7L7 4Z" fill="hsl(var(--primary))" />
        </svg>
      </div>
       <h2 className="font-headline text-3xl font-bold tracking-tighter text-[hsl(var(--primary))] [text-shadow:0_0_8px_hsl(var(--primary)/.7)]" translate="no">
        Berton
      </h2>
    </Link>
  );
}

function NavMenu({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();
  const Comp = isMobile ? 'div' : 'nav';
  
  const userPermissions = permissions[currentUser.role];

  const visibleNavItems = navItems
    .filter(item => userPermissions.includes(item.id))
    .map(item => {
      if (item.subItems) {
        return {
          ...item,
          subItems: item.subItems.filter(sub => userPermissions.includes(sub.id))
        };
      }
      return item;
    })
    .filter(item => !item.subItems || item.subItems.length > 0);

  return (
    <Comp
      className={cn(
        isMobile
          ? 'grid gap-2 text-lg font-medium'
          : 'hidden md:flex items-center gap-1 text-sm font-medium'
      )}
    >
      {isMobile && <Logo />}
      {visibleNavItems.map((item) => {
        const isParentActive = item.subItems?.some(sub => pathname === sub.href) ?? false;

        if (item.subItems && item.subItems.length > 0) {
          if (isMobile) {
            return (
              <Accordion type="single" collapsible key={item.id} className="w-full">
                <AccordionItem value={item.id} className="border-b-0">
                  <AccordionTrigger 
                    className={cn(
                      'nav-link rounded-md px-4 py-3 flex items-center hover:no-underline',
                      isParentActive && 'active'
                    )} 
                    data-nav-id={item.id}
                  >
                    <item.icon className="h-5 w-5 mr-4" />
                    <span translate="no">{item.label}</span>
                  </AccordionTrigger>
                  <AccordionContent className="pl-8 flex flex-col gap-1 mt-1">
                    {item.subItems.map(subItem => (
                       <Link
                          key={subItem.href}
                          href={subItem.href}
                          data-nav-id={item.id}
                          className={cn(
                            'nav-link rounded-md flex items-center px-4 py-3',
                            pathname === subItem.href && 'active'
                          )}
                        >
                        <subItem.icon className="h-5 w-5 mr-4" />
                        <span translate="no">{subItem.label}</span>
                      </Link>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            );
          }

          return (
            <DropdownMenu key={item.id}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className={cn(
                  'nav-link rounded-md px-3 py-2',
                  isParentActive && 'active'
                )} data-nav-id={item.id}>
                  <span translate="no">{item.label}</span>
                  <ChevronDown className="h-4 w-4 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {item.subItems.map(subItem => (
                  <DropdownMenuItem key={subItem.href} asChild>
                    <Link href={subItem.href} className="flex items-center gap-2 cursor-pointer">
                       <subItem.icon className="h-4 w-4"/>
                       <span translate="no">{subItem.label}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href!}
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
        );
      })}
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
            <SheetContent side="left" className="flex flex-col p-0">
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
            <DropdownMenuItem asChild>
              <Link href="/login">Sair</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
