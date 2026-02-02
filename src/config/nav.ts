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
  Plug,
  Terminal,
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
  color: string;
  subItems?: NavSubItem[];
};

export const navItems: NavItem[] = [
  { id: 'dashboard', href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', color: '195 100% 45%' },
  {
    id: 'planning-costs',
    icon: FileText,
    label: 'Planejamento e Custos',
    color: '140 80% 45%',
    subItems: [
        { id: 'proposals', href: '/proposals', icon: Calculator, label: 'Orçamentos' },
        { id: 'schedule', href: '/schedule', icon: GanttChartSquare, label: 'Cronograma' },
    ]
  },
  { id: 'obra', href: '/obra', icon: Hammer, label: 'Obra', color: '30 90% 55%' },
  { id: 'tasks', href: '/tasks', icon: KanbanSquare, label: 'Tarefas', color: '220 85% 65%' },
  { id: 'checklists', href: '/checklists', icon: ListChecks, label: 'Checklists', color: '45 100% 55%' },
  { id: 'team', href: '/team', icon: Users, label: 'Equipe', color: '320 80% 60%' },
  { id: 'minutes', href: '/minutes', icon: BookCopy, label: 'Diário de Obra', color: '160 70% 45%' },
  {
    id: 'ai-management',
    icon: BrainCircuit,
    label: 'Gestão de IAs e Prompts',
    color: '0 80% 60%',
    subItems: [
        { id: 'ai-connectors', href: '/ai-management', icon: Plug, label: 'Conectores' },
        { id: 'ai-prompts', href: '/ai-management/prompts', icon: Terminal, label: 'Prompts' },
    ]
  },
];

export const permissions: Record<UserRole, string[]> = {
    'Admin': ['dashboard', 'planning-costs', 'proposals', 'schedule', 'obra', 'tasks', 'checklists', 'team', 'minutes', 'ai-management', 'ai-connectors', 'ai-prompts'],
    'Gestor de Obra': ['dashboard', 'planning-costs', 'proposals', 'schedule', 'obra', 'tasks', 'checklists', 'team', 'minutes', 'ai-management', 'ai-connectors', 'ai-prompts'],
    'Gestor de Projetos': ['dashboard', 'planning-costs', 'schedule', 'tasks', 'checklists', 'minutes', 'ai-management', 'ai-connectors', 'ai-prompts'],
    'Obra': ['planning-costs', 'proposals', 'schedule', 'tasks', 'checklists', 'minutes', 'ai-management', 'ai-connectors', 'ai-prompts'],
    'Projetos': ['planning-costs', 'schedule', 'tasks', 'checklists', 'minutes', 'ai-management', 'ai-connectors', 'ai-prompts'],
};
