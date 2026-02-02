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
  { id: 'proposals', href: '/proposals', icon: Calculator, label: 'Orçamentos', color: '280 85% 65%' },
  { id: 'obra', href: '/obra', icon: Hammer, label: 'Obra', color: '30 90% 55%' },
  { id: 'logbook', href: '/logbook', icon: BookCopy, label: 'Logbook', color: '160 70% 45%' },
  { id: 'tasks', href: '/tasks', icon: KanbanSquare, label: 'Tarefas', color: '220 85% 65%' },
  { id: 'checklists', href: '/checklists', icon: ListChecks, label: 'Checklists', color: '45 100% 55%' },
  { id: 'schedule', href: '/schedule', icon: GanttChartSquare, label: 'Cronograma', color: '10 80% 55%' },
  { id: 'team', href: '/team', icon: Users, label: 'Equipe', color: '320 80% 60%' },
  { id: 'minutes', href: '/minutes', icon: FileText, label: 'Atas', color: '210 80% 60%' },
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
    'Admin': ['dashboard', 'proposals', 'obra', 'logbook', 'tasks', 'checklists', 'schedule', 'team', 'minutes', 'ai-management', 'ai-connectors', 'ai-prompts'],
    'Gestor de Obra': ['dashboard', 'proposals', 'obra', 'logbook', 'tasks', 'checklists', 'schedule', 'minutes', 'ai-management', 'ai-connectors', 'ai-prompts'],
    'Gestor de Projetos': ['dashboard', 'logbook', 'tasks', 'checklists', 'schedule', 'minutes', 'ai-management', 'ai-connectors', 'ai-prompts'],
    'Obra': ['proposals', 'logbook', 'tasks', 'checklists', 'schedule', 'minutes', 'ai-management', 'ai-connectors', 'ai-prompts'],
    'Projetos': ['logbook', 'tasks', 'checklists', 'schedule', 'minutes', 'ai-management', 'ai-connectors', 'ai-prompts'],
};
