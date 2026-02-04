'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ChevronDown,
  PanelLeft,
  Bell,
  User,
  Settings,
  LogOut,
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { teamMembers } from '@/lib/data';
import type { TeamMember } from '@/lib/types';
import { navItems, permissions } from '@/config/nav';
import { SvgLogo } from './logo';

// Mock current user. In a real app, this would come from an auth context.
// Ex: Marcelo (Admin), Elke (Gerente), Juliana (Gestor de Projetos), Ana (Usuário)
const currentUser: TeamMember = teamMembers.find(m => m.role === 'Admin') ?? teamMembers[0]; 

function Logo() {
  return (
    <Link href="/dashboard" className="flex items-center mr-4">
      <div className="w-56">
        <SvgLogo />
      </div>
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
          : 'hidden md:flex items-center gap-8 text-lg font-medium'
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
                      'nav-link px-4 py-3 flex items-center hover:no-underline',
                      isParentActive && 'active'
                    )} 
                    style={{ '--nav-color-hsl': item.color } as React.CSSProperties}
                  >
                    <item.icon className="h-5 w-5 mr-4" />
                    <span translate="no">{item.label}</span>
                  </AccordionTrigger>
                  <AccordionContent className="pl-8 flex flex-col gap-1 mt-1">
                    {item.subItems.map(subItem => (
                       <Link
                          key={subItem.href}
                          href={subItem.href}
                          className={cn(
                            'nav-link flex items-center px-4 py-3',
                            pathname === subItem.href && 'active'
                          )}
                           style={{ '--nav-color-hsl': item.color } as React.CSSProperties}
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
                <Button 
                    variant="ghost" 
                    className={cn('nav-link p-6 text-xl font-bold', isParentActive && 'active')}
                    style={{ '--nav-color-hsl': item.color } as React.CSSProperties}
                >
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
            className={cn(
              'nav-link px-6 py-2 text-xl font-bold',
              isMobile && 'flex items-center px-4 py-3',
              pathname === item.href && 'active'
            )}
            style={{ '--nav-color-hsl': item.color } as React.CSSProperties}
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
  const [mounted, setMounted] = React.useState(false);
  const [hasNotification, setHasNotification] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    
    const checkNotification = () => {
        if (localStorage.getItem('new-task-notification') === 'true') {
            setHasNotification(true);
        } else {
            setHasNotification(false);
        }
    };

    checkNotification();

    const handleStorageChange = () => checkNotification();

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('task-notification', handleStorageChange);

    return () => {
        window.removeEventListener('storage', handleStorageChange);
        window.removeEventListener('task-notification', handleStorageChange);
    };
  }, []);

  if (!mounted) {
      return (
        <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b border-border/40 bg-background/95 px-4 md:px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex items-center">
                <div className="md:hidden mr-2">
                    <Button variant="ghost" size="icon" className="shrink-0" disabled>
                        <PanelLeft className="h-5 w-5" />
                    </Button>
                </div>
                <Logo />
            </div>
            <div className="flex w-full items-center gap-4 md:ml-auto md:w-auto justify-end">
                <div className="h-9 w-9 rounded-full bg-muted/50" />
                <div className="h-9 w-9 rounded-full bg-muted/50" />
            </div>
       </header>
      )
  }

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
          <>
            <Button variant="ghost" size="icon" className="relative rounded-full">
                {hasNotification && (
                  <span className="absolute top-1 right-1 h-3 w-3 rounded-full bg-destructive border-2 border-background" />
                )}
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
                <DropdownMenuItem asChild>
                  <Link href={`/team/${currentUser.id}`}><User className="mr-2"/>Perfil</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/settings"><Settings className="mr-2"/>Configurações</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/login"><LogOut className="mr-2"/>Sair</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
      </div>
    </header>
  );
}
