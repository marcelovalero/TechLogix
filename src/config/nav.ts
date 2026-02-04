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
  PencilRuler,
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
        { id: 'commercial', href: '/commercial', icon: DollarSign, label: 'Comercial' },
    ]
  },
  { id: 'minutes', href: '/minutes', icon: BookCopy, label: 'Logbook', color: '140 80% 45%' },
  { id: 'checklists', href: '/checklists', icon: ListChecks, label: 'Checklists', color: '45 100% 55%' },
  {
    id: 'team',
    icon: Users,
    label: 'Equipe',
    color: '320 80% 60%',
    subItems: [
        { id: 'team-members', href: '/team', icon: Users, label: 'Membros da Equipe' },
        { id: 'team-assessments', href: '/team/assessments', icon: PencilRuler, label: 'Avaliações de Perfil' },
    ]
  },
  {
    id: 'ai-management',
    icon: BrainCircuit,
    label: 'Gestão de IA',
    color: '0 80% 60%',
    subItems: [
        { id: 'ai-connectors', href: '/ai-management', icon: Plug, label: 'Conectores' },
        { id: 'ai-prompts', href: '/ai-management/prompts', icon: Terminal, label: 'Prompts' },
    ]
  },
];

export const permissions: Record<UserRole, string[]> = {
    'Admin': ['dashboard', 'planning-costs', 'proposals', 'schedule', 'commercial', 'minutes', 'checklists', 'team', 'ai-management', 'ai-connectors', 'ai-prompts', 'team-members', 'team-assessments'],
    'Gestor de Obra': ['dashboard', 'planning-costs', 'proposals', 'schedule', 'commercial', 'minutes', 'checklists', 'team', 'ai-management', 'ai-connectors', 'ai-prompts', 'team-members', 'team-assessments'],
    'Gestor de Projetos': ['dashboard', 'planning-costs', 'schedule', 'commercial', 'minutes', 'checklists', 'ai-management', 'ai-connectors', 'ai-prompts', 'team-members', 'team-assessments'],
    'Obra': ['planning-costs', 'proposals', 'schedule', 'commercial', 'minutes', 'checklists', 'ai-management', 'ai-connectors', 'ai-prompts', 'team-members', 'team-assessments'],
    'Projetos': ['planning-costs', 'schedule', 'commercial', 'minutes', 'checklists', 'ai-management', 'ai-connectors', 'ai-prompts', 'team-members', 'team-assessments'],
};
