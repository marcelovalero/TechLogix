'use client';

import Link from 'next/link';
import {
  Briefcase,
  Wallet,
  GanttChartSquare,
  Clock,
  MessageSquareWarning,
  ShieldAlert,
  DollarSign,
} from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { HealthCard } from './_components/health-card';
import { ScheduleEvolutionChart } from './_components/project-health-trend-chart';
import { CriticalProjectsList } from './_components/critical-projects-list';
import type { ProjectHealth, ProjectHealthStatus, TeamMember } from '@/lib/types';
import { budgets, tasks, atas, logEntries, teamMembers } from '@/lib/data';

// Helper to format currency
const formatCurrency = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

// --- METRIC CALCULATIONS ---
const activeProjects = budgets.length;
const totalBudget = budgets.reduce((acc, budget) => acc + budget.total, 0);
const overdueTasks = tasks.filter(task => new Date(task.dueDate) < new Date() && task.status !== 'Done').length;
const pendingDecisions = atas.filter(ata => ata.status === 'Pendente').length;
const openNCRs = logEntries.filter(entry => entry.type === 'Occurrence' && entry.status === 'Open').length;
const scheduleAdherence = 85; // Mocked for now

// --- STATUS LOGIC ---
const getScheduleStatus = (value: number): ProjectHealthStatus => {
  if (value >= 90) return 'good';
  if (value >= 80) return 'warning';
  return 'danger';
};
const getOverdueStatus = (count: number): ProjectHealthStatus => {
  if (count === 0) return 'good';
  if (count <= 3) return 'warning';
  return 'danger';
};
const getPendingStatus = (count: number): ProjectHealthStatus => {
  if (count <= 2) return 'good';
  if (count <= 5) return 'warning';
  return 'danger';
};
const getNCRStatus = (count: number): ProjectHealthStatus => {
  if (count === 0) return 'good';
  if (count <= 2) return 'warning';
  return 'danger';
};

// --- MOCK DATA FOR LIST ---
const MOCK_CRITICAL_PROJECTS: ProjectHealth[] = [
  {
    id: 'PH01',
    name: 'Reforma Apartamento 72',
    isp: 65,
    costDeviation: 15,
    scheduleAdherence: 80,
    reworkIndex: 8,
    pendingDecisions: 3,
    status: 'warning',
    mainRisk: 'Custo',
  },
  {
    id: 'PH03',
    name: 'Flórida Magik',
    isp: 40,
    costDeviation: 25,
    scheduleAdherence: 60,
    reworkIndex: 15,
    pendingDecisions: 8,
    status: 'danger',
    mainRisk: 'Custo',
  },
  {
    id: 'PH02',
    name: 'Escritório Comercial Cyrela',
    isp: 88,
    costDeviation: -2,
    scheduleAdherence: 95,
    reworkIndex: 2,
    pendingDecisions: 1,
    status: 'good',
    mainRisk: 'Prazo',
  },
];

// Mock current user to determine role. In a real app, this would come from an auth context.
const currentUser: TeamMember = teamMembers.find(m => m.role === 'Admin') ?? teamMembers[0];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Dashboard de Saúde da Operação" navId="dashboard">
        {currentUser.role === 'Admin' && (
            <Button asChild>
              <Link href="/financial">
                <DollarSign className="mr-2" />
                Acessar Financeiro
              </Link>
            </Button>
        )}
      </PageHeader>

      {/* Health Indicators */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <HealthCard
          title="Projetos Ativos"
          value={activeProjects.toString()}
          description="Total de projetos em andamento"
          status="neutral"
          icon={Briefcase}
        />
        <HealthCard
          title="Orçamento Total"
          value={formatCurrency(totalBudget)}
          description="Soma dos orçamentos aprovados"
          status="neutral"
          icon={Wallet}
        />
        <HealthCard
          title="Aderência ao Cronograma"
          value={`${scheduleAdherence}%`}
          description="Progresso vs. Planejado"
          status={getScheduleStatus(scheduleAdherence)}
          icon={GanttChartSquare}
        />
        <HealthCard
          title="Tarefas Atrasadas"
          value={overdueTasks.toString()}
          description="Fora do prazo e não concluídas"
          status={getOverdueStatus(overdueTasks)}
          icon={Clock}
        />
        <HealthCard
          title="Decisões Pendentes"
          value={pendingDecisions.toString()}
          description="Aguardando resolução em ata"
          status={getPendingStatus(pendingDecisions)}
          icon={MessageSquareWarning}
        />
        <HealthCard
          title="RNCs Abertas"
          value={openNCRs.toString()}
          description="Registros de Não Conformidade"
          status={getNCRStatus(openNCRs)}
          icon={ShieldAlert}
        />
      </div>

      {/* Charts & Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <ScheduleEvolutionChart />
        </div>
        <div className="lg:col-span-2">
          <CriticalProjectsList projects={MOCK_CRITICAL_PROJECTS} />
        </div>
      </div>
    </div>
  );
}
