'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ChevronDown,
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { teamMembers } from '@/lib/data';
import type { TeamMember } from '@/lib/types';
import { navItems, permissions } from '@/config/nav';

// Mock current user. In a real app, this would come from an auth context.
// Ex: Marcelo (Admin), Elke (Gerente), Juliana (Gestor de Projetos), Ana (Usuário)
const currentUser: TeamMember = teamMembers.find(m => m.role === 'Admin') ?? teamMembers[0]; 

function Logo() {
  return (
    <Link href="/dashboard" className="flex items-center gap-3 mr-4">
      <div className="w-9 h-10 flex items-center justify-center">
        <svg viewBox="0 0 52 62" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto">
          <path d="M0 29V0H21.5C38.5 0 45.5 6.5 45.5 14.5C45.5 22.5 38.5 29 21.5 29H0Z" fill="hsl(var(--muted-foreground))" fillOpacity="0.7"/>
          <path d="M9.5 33H24C41.1667 33 51.5 40.6667 51.5 50C51.5 59.3333 41.1667 62 24 62H0V33H9.5Z" fill="hsl(var(--logo-red))"/>
        </svg>
      </div>
       <h2 className="font-headline text-3xl font-bold tracking-tighter text-[hsl(var(--logo-red))] [text-shadow:0_0_8px_hsl(var(--logo-red)/.7)]" translate="no">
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
  const [srNavText, setSrNavText] = React.useState('');

  React.useEffect(() => {
    setSrNavText('Alternar menu de navegação');
  }, []);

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
                <span className="sr-only">{srNavText}</span>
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
