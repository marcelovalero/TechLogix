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
    <Link href="/dashboard" className="flex items-center mr-4">
      <div className="w-56">
        <svg viewBox="0 0 300 62" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto">
          <path d="M21.5293 0L38.9915 0C55.4389 0 57.5193 11.2392 51.0425 18.0699C44.5658 24.9005 32.551 29.5 21.5293 29.5H0V0H21.5293Z" fill="hsl(var(--muted-foreground))"/>
          <path d="M0 32.5H21.5293C32.551 32.5 44.5658 37.0995 51.0425 43.9301C57.5193 50.7608 55.4389 62 38.9915 62H0V32.5Z" fill="hsl(var(--logo-red))"/>
          <text x="75" y="30" fontFamily="Space Grotesk, sans-serif" fontSize="28" fontWeight="bold" fill="hsl(var(--foreground))">BERTON</text>
          <rect x="75" y="37" width="160" height="2" fill="hsl(var(--foreground))"/>
          <text x="75" y="55" fontFamily="Space Grotesk, sans-serif" fontSize="12" letterSpacing="4" fill="hsl(var(--foreground))">ENGENHARIA</text>
        </svg>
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
          : 'hidden md:flex items-center gap-8 text-base font-medium'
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
                    className={cn('nav-link', isParentActive && 'active')}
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
              'nav-link px-3 py-2',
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
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b border-border/40 bg-background/95 px-4 md:px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center">
        <div className="md:hidden mr-2">
          {isMounted ? (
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
          ) : null}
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
