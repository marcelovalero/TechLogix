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
