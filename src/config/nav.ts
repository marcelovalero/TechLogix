import type { LucideIcon } from 'lucide-react';
import {
  BookCopy,
  LayoutDashboard,
  FileText,
  Users,
  KanbanSquare,
  GanttChartSquare,
  Hammer,
} from 'lucide-react';
import type { UserRole } from '@/lib/types';

export type NavSubItem = {
  id: string;
  href: string;
  icon: LucideIcon;
  label: string;
};

export type NavItem = {
  id: string;
  href?: string;
  icon: LucideIcon;
  label: string;
  subItems?: NavSubItem[];
};

export const navItems: NavItem[] = [
  { id: 'dashboard', href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'reformas', href: '/reformas', icon: Hammer, label: 'Gestão de Reformas' },
  { id: 'logbook', href: '/logbook', icon: BookCopy, label: 'Diário de Bordo' },
  { id: 'tasks', href: '/tasks', icon: KanbanSquare, label: 'Tarefas' },
  { id: 'schedule', href: '/schedule', icon: GanttChartSquare, label: 'Cronograma' },
  { id: 'team', href: '/team', icon: Users, label: 'Equipe' },
  { id: 'minutes', href: '/minutes', icon: FileText, label: 'Atas' },
];

export const permissions: Record<UserRole, string[]> = {
    Admin: ['dashboard', 'reformas', 'logbook', 'tasks', 'schedule', 'team', 'minutes'],
    Gestor: ['dashboard', 'reformas', 'logbook', 'tasks', 'schedule', 'team', 'minutes'],
    Usuário: ['dashboard', 'reformas', 'logbook', 'tasks', 'schedule'],
};
