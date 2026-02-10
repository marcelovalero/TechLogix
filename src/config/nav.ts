import type { LucideIcon } from 'lucide-react';
import {
  BookCopy,
  LayoutDashboard,
  Users,
  GanttChartSquare,
  BrainCircuit,
  ListChecks,
  Plug,
  Terminal,
  PencilRuler,
  GraduationCap,
  Landmark,
  HeartHandshake,
  Award,
  Wallet,
  FileText,
  ClipboardList,
  Video,
  Layers,
  FileSearch,
  ClipboardCheck,
  Gavel,
  BarChart3,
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
    id: 'planning',
    icon: Wallet,
    label: 'Planejamento e Custos',
    color: '210 80% 60%',
    subItems: [
        { id: 'schedule', href: '/schedule', icon: GanttChartSquare, label: 'Cronograma' },
        { id: 'proposals', href: '/proposals', icon: Wallet, label: 'Orçamentos' },
        { id: 'commercial', href: '/commercial', icon: FileText, label: 'Comercial' },
        { id: 'financial', href: '/financial', icon: BarChart3, label: 'Financeiro' },
        { id: 'logbook', href: '/minutes', icon: BookCopy, label: 'Logbook & Atas' },
        { id: 'governance', href: '/governance', icon: Gavel, label: 'Governança' },
    ]
  },
  {
    id: 'internal-procedures',
    icon: ListChecks,
    label: 'Procedimentos Internos',
    color: '45 100% 55%',
    subItems: [
        { id: 'checklists', href: '/checklists', icon: ListChecks, label: 'Checklists' },
        { id: 'forms', href: '/internal-procedures/forms', icon: ClipboardList, label: 'Formulários' },
        { id: 'rdo', href: '/rdo', icon: ClipboardCheck, label: 'Diário de Obra (RDO)' },
    ]
  },
  {
    id: 'project-revision',
    icon: Layers,
    label: 'Projetos',
    color: '240 80% 60%',
    subItems: [
        { 
          id: 'new-revision', 
          href: '/project-revision/new', 
          icon: FileSearch, 
          label: 'Compatibilização de Projetos' 
        },
        { 
          id: 'revision-history', 
          href: '/project-revision/history', 
          icon: ClipboardCheck, 
          label: 'Histórico de Conflitos' 
        },
    ]
  },
  {
    id: 'team',
    icon: Users,
    label: 'Gestão de Pessoas',
    color: '320 80% 60%',
    subItems: [
        { id: 'team-members', href: '/team', icon: Users, label: 'Colaboradores' },
        { id: 'team-assessments', href: '/team/assessments', icon: PencilRuler, label: 'Performance' },
        { id: 'team-university', href: '/team/university', icon: GraduationCap, label: 'Universidade (LXP)' },
    ]
  },
  {
    id: 'ai-management',
    icon: BrainCircuit,
    label: 'Configurações do Assistente',
    color: '0 80% 60%',
    subItems: [
        { id: 'ai-connectors', href: '/ai-management', icon: Plug, label: 'Assistentes de IA' },
        { id: 'ai-prompts', href: '/ai-management/prompts', icon: Terminal, label: 'Instruções de Trabalho' },
    ]
  },
  {
    id: 'institutional',
    icon: Landmark,
    label: 'Institucional',
    color: '210 40% 55%',
    subItems: [
        { id: 'institutional-culture', href: '/institutional', icon: HeartHandshake, label: 'Nossa Cultura' },
        { id: 'institutional-portfolio', href: '/institutional/portfolio', icon: Award, label: 'Portfólio de Projetos' },
    ]
  },
];

// Hierarquia de 4 níveis (simplificada para os 3 níveis de usuário do app)
// Admin: Acesso total para gestão de sistema e licenças (simulado).
// Gestor (Projetos/Obra): Acesso operacional e de gestão da maioria dos módulos.
// Usuário (Projetos/Obra): Acesso focado em suas tarefas operacionais.
export const permissions: Record<UserRole, string[]> = {
    'Admin': [ // Acesso Total
      'dashboard', 'planning', 'schedule', 'proposals', 'commercial', 'financial', 'logbook', 'governance',
      'internal-procedures', 'checklists', 'forms', 'rdo',
      'project-revision', 'new-revision', 'revision-history',
      'team', 'team-members', 'team-assessments', 'team-university',
      'ai-management', 'ai-connectors', 'ai-prompts',
      'institutional', 'institutional-culture', 'institutional-portfolio',
    ],
    'Gestor de Projetos': [ // Acesso de Gestão Operacional, sem configuração de IA
      'dashboard', 'planning', 'schedule', 'proposals', 'commercial', 'financial', 'logbook', 'governance',
      'internal-procedures', 'checklists', 'forms', 'rdo',
      'project-revision', 'new-revision', 'revision-history',
      'team', 'team-members', 'team-assessments', 'team-university',
      'institutional', 'institutional-culture', 'institutional-portfolio',
    ],
     'Gestor de Obra': [ // Similar ao Gestor de Projetos
      'dashboard', 'planning', 'schedule', 'proposals', 'commercial', 'financial', 'logbook', 'governance',
      'internal-procedures', 'checklists', 'forms', 'rdo',
      'project-revision', 'new-revision', 'revision-history',
      'team', 'team-members', 'team-assessments', 'team-university',
      'institutional', 'institutional-culture', 'institutional-portfolio',
    ],
    'Projetos': [ // Foco em design, revisão e logbook
      'dashboard',
      'logbook',
      'project-revision', 'new-revision', 'revision-history',
      'team',
      'team-members',
      'team-assessments',
      'team-university',
      'institutional', 'institutional-culture', 'institutional-portfolio',
    ],
    'Obra': [ // Foco em execução, procedimentos de campo e logbook
      'dashboard',
      'logbook',
      'internal-procedures', 'checklists', 'forms', 'rdo',
      'team',
      'team-members',
      'team-assessments',
      'team-university',
      'institutional', 'institutional-culture', 'institutional-portfolio',
    ],
};
