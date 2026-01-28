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
  Orbit,
  KanbanSquare,
} from 'lucide-react';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/logbook', icon: BookCopy, label: 'Diário de Bordo' },
  { href: '/tasks', icon: KanbanSquare, label: 'Controle de Tarefas' },
  { href: '/team', icon: Users, label: 'Team' },
  { href: '/minutes', icon: FileText, label: 'Minutes' },
  { href: '/checklists', icon: ListChecks, label: 'Checklists' },
  { href: '/history', icon: History, label: 'History' },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="shrink-0 text-sidebar-foreground hover:text-primary">
                <Orbit className="size-7" />
            </Button>
            <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                <h2 className="text-xl font-bold font-headline text-sidebar-foreground">TechLogix</h2>
            </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref legacyBehavior>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <a>
                    <item.icon />
                    <span>{item.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 group-data-[collapsible=icon]:p-2">
        {/* Can add user profile dropdown here */}
      </SidebarFooter>
    </Sidebar>
  );
}

export function AppHeader({ children }: { children: React.ReactNode }) {
  return (
    <header className="flex h-14 items-center gap-4 border-b bg-card/40 backdrop-blur-sm px-4 lg:h-[60px] lg:px-6 sticky top-0 z-30">
        <SidebarTrigger className="md:hidden"/>
        <div className="flex-1">
            {/* Can add search or other header elements */}
        </div>
        {children}
    </header>
  )
}
