import type { LucideIcon } from 'lucide-react';
import {
  BookCopy,
  LayoutDashboard,
  FileText,
  Users,
  KanbanSquare,
  GanttChartSquare,
  Hammer,
  DollarSign,
  Calculator,
  BrainCircuit,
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
  { id: 'financial', href: '/financial', icon: DollarSign, label: 'Financeiro' },
  { id: 'proposals', href: '/proposals', icon: Calculator, label: 'Orçamentos' },
  { id: 'obra', href: '/obra', icon: Hammer, label: 'Obra' },
  { id: 'logbook', href: '/logbook', icon: BookCopy, label: 'Logbook' },
  { id: 'tasks', href: '/tasks', icon: KanbanSquare, label: 'Tarefas' },
  { id: 'schedule', href: '/schedule', icon: GanttChartSquare, label: 'Cronograma' },
  { id: 'team', href: '/team', icon: Users, label: 'Equipe' },
  { id: 'minutes', href: '/minutes', icon: FileText, label: 'Atas' },
  { id: 'ai-management', href: '/ai-management', icon: BrainCircuit, label: 'Gestão de IAs' },
];

export const permissions: Record<UserRole, string[]> = {
    'Admin': ['dashboard', 'financial', 'proposals', 'obra', 'logbook', 'tasks', 'schedule', 'team', 'minutes', 'ai-management'],
    'Gestor de Obra': ['dashboard', 'financial', 'proposals', 'obra', 'logbook', 'schedule', 'minutes'],
    'Gestor de Projetos': ['dashboard', 'financial', 'logbook', 'schedule', 'minutes'],
    'Obra': ['financial', 'proposals', 'logbook', 'schedule', 'minutes'],
    'Projetos': ['financial', 'logbook', 'schedule', 'minutes'],
};
