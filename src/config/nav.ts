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
  ListChecks,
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
  { id: 'checklists', href: '/checklists', icon: ListChecks, label: 'Checklists' },
  { id: 'schedule', href: '/schedule', icon: GanttChartSquare, label: 'Cronograma' },
  { id: 'team', href: '/team', icon: Users, label: 'Equipe' },
  { id: 'minutes', href: '/minutes', icon: FileText, label: 'Atas' },
  { id: 'ai-management', href: '/ai-management', icon: BrainCircuit, label: 'Gestão de IAs' },
];

export const permissions: Record<UserRole, string[]> = {
    'Admin': ['dashboard', 'financial', 'proposals', 'obra', 'logbook', 'tasks', 'checklists', 'schedule', 'team', 'minutes', 'ai-management'],
    'Gestor de Obra': ['dashboard', 'proposals', 'obra', 'logbook', 'tasks', 'checklists', 'schedule', 'minutes'],
    'Gestor de Projetos': ['dashboard', 'logbook', 'tasks', 'checklists', 'schedule', 'minutes'],
    'Obra': ['proposals', 'logbook', 'tasks', 'checklists', 'schedule', 'minutes'],
    'Projetos': ['logbook', 'tasks', 'checklists', 'schedule', 'minutes'],
};
