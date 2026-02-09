'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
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
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { BotIcon } from '../icons/bot-icon';
import { storageService } from '@/services/storageService';

const currentUser: TeamMember = teamMembers.find(m => m.role === 'Admin') ?? teamMembers[0]; 

function Logo() {
  return (
    <Link href="/dashboard" className="flex items-center mr-2 shrink-0">
      <div className="w-40 lg:w-48 transition-all">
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
          ? 'grid gap-2 text-lg font-medium p-4'
          : 'hidden md:flex items-center gap-1 lg:gap-2 text-sm font-semibold flex-1 justify-center'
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
                    className={cn(
                      'nav-link px-2 lg:px-3 h-9 text-sm lg:text-base font-bold whitespace-nowrap shrink', 
                      isParentActive && 'active'
                    )}
                    style={{ '--nav-color-hsl': item.color } as React.CSSProperties}
                >
                  <span translate="no" className="truncate">{item.label}</span>
                  <ChevronDown className="h-3 w-3 ml-1 shrink-0" />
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
            key={item.href || item.id}
            href={item.href!}
            className={cn(
              'nav-link px-2 lg:px-3 py-2 text-sm lg:text-base font-bold whitespace-nowrap shrink',
              isMobile && 'flex items-center px-4 py-3 text-lg',
              pathname === item.href && 'active'
            )}
            style={{ '--nav-color-hsl': item.color } as React.CSSProperties}
          >
            {isMobile && <item.icon className="h-5 w-5 mr-4" />}
            <span translate="no" className="truncate">{item.label}</span>
          </Link>
        );
      })}
    </Comp>
  );
}

export function AppHeader() {
  const [mounted, setMounted] = React.useState(false);
  const [hasTaskNotification, setHasTaskNotification] = React.useState(false);
  const [aiAnalysisResult, setAiAnalysisResult] = React.useState<{ meetingId: string; meetingTitle: string } | null>(null);
  const router = useRouter();

  React.useEffect(() => {
    setMounted(true);
    const checkNotification = () => {
        setHasTaskNotification(storageService.get('new-task-notification') === 'true');
        
        const analysisStatusRaw = storageService.get<any>('analysis_status');
        if (analysisStatusRaw) {
            try {
                const analysisData = analysisStatusRaw;
                if (analysisData.status === 'completed') {
                    setAiAnalysisResult({ meetingId: analysisData.meetingId, meetingTitle: analysisData.meetingTitle });
                } else {
                    setAiAnalysisResult(null);
                }
            } catch (e) {
                setAiAnalysisResult(null);
            }
        } else {
            setAiAnalysisResult(null);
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

  const handleReviewAiAnalysis = () => {
    if (aiAnalysisResult) {
        storageService.save('routeToCuration', aiAnalysisResult.meetingId);
        router.push('/minutes');
    }
  }

  const hasAnyNotification = hasTaskNotification || !!aiAnalysisResult;

  if (!mounted) {
      return (
        <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b border-border/40 bg-background/95 px-4 md:px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex items-center flex-1">
                <div className="md:hidden mr-2 h-10 w-10 shrink-0" />
                <Logo />
            </div>
            <div className="flex items-center gap-4 justify-end">
                <div className="h-9 w-9 rounded-full bg-muted/50" />
                <div className="h-9 w-9 rounded-full bg-muted/50" />
            </div>
       </header>
      )
  }

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center border-b border-border/40 bg-background/95 px-4 md:px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center flex-1 min-w-0">
        <div className="md:hidden mr-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="shrink-0">
                  <PanelLeft className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="flex flex-col p-0 w-72">
                <NavMenu isMobile={true} />
              </SheetContent>
            </Sheet>
        </div>
        <Logo />
        <NavMenu />
      </div>

      <div className="flex items-center gap-2 ml-2 shrink-0">
        <DropdownMenu>
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="relative rounded-full">
                                {hasAnyNotification && (
                                <span className="absolute top-1 right-1 h-3 w-3 rounded-full bg-destructive border-2 border-background" />
                                )}
                                <Bell className="h-5 w-5" />
                            </Button>
                        </DropdownMenuTrigger>
                    </TooltipTrigger>
                    {aiAnalysisResult && <TooltipContent><p>Você tem novas análises de IA prontas para revisão e aprovação final.</p></TooltipContent>}
                </Tooltip>
            </TooltipProvider>
            <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>Notificações</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {aiAnalysisResult ? (
                     <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                           <DropdownMenuItem className="flex items-start gap-3 cursor-pointer" onClick={handleReviewAiAnalysis} onSelect={(e) => e.preventDefault()}>
                                <BotIcon className="w-5 h-5 text-primary mt-1" />
                                <div>
                                    <p className="font-semibold">Análise de IA Concluída</p>
                                    <p className="text-xs text-muted-foreground truncate">A reunião "{aiAnalysisResult.meetingTitle}" está pronta para sua revisão.</p>
                                </div>
                            </DropdownMenuItem>
                        </TooltipTrigger>
                        <TooltipContent side="left" align="start">
                          <p>Clique para abrir o editor e dar o veredito final sobre as sugestões da IA.</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                ) : hasTaskNotification ? (
                    <DropdownMenuItem className="flex items-start gap-3" disabled>
                        <p className="text-sm text-muted-foreground">Novas tarefas foram adicionadas ao logbook.</p>
                    </DropdownMenuItem>
                ) : (
                    <DropdownMenuItem disabled>
                        <p className="text-sm text-muted-foreground text-center w-full">Nenhuma nova notificação</p>
                    </DropdownMenuItem>
                )}
            </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full">
              <Avatar className="h-9 w-9">
                <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} />
                <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Minha Conta ({currentUser.role})</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href={`/team/${currentUser.id}`} className="cursor-pointer"><User className="mr-2 h-4 w-4"/>Perfil</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/settings" className="cursor-pointer"><Settings className="mr-2 h-4 w-4"/>Configurações</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/login" className="cursor-pointer"><LogOut className="mr-2 h-4 w-4"/>Sair</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
