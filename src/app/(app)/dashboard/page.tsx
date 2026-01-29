'use client';

import {
  ShieldAlert,
  TrendingDown,
  DollarSign,
  GanttChartSquare,
  ClipboardX,
  Users,
} from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { HealthCard } from './_components/health-card';
import { ProjectHealthTrendChart } from './_components/project-health-trend-chart';
import { CriticalProjectsList } from './_components/critical-projects-list';
import type { ProjectHealth } from '@/lib/types';

// Mock data simulating calculated health indicators from multiple sources
const MOCK_HEALTH_DATA: {
  isp: { value: number; status: ProjectHealth['status']; trend: 'up' | 'down' | 'stable' };
  cost: { value: number; status: ProjectHealth['status'] };
  schedule: { value: number; status: ProjectHealth['status'] };
  risks: { value: number; status: ProjectHealth['status'] };
  rework: { value: number; status: ProjectHealth['status'] };
  workload: { value: number; status: ProjectHealth['status'] };
  criticalProjects: ProjectHealth[];
} = {
  isp: { value: 65, status: 'warning', trend: 'down' },
  cost: { value: 18, status: 'danger' },
  schedule: { value: 85, status: 'good' },
  risks: { value: 8, status: 'warning' },
  rework: { value: 12, status: 'danger' },
  workload: { value: 90, status: 'good' },
  criticalProjects: [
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
  ],
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Dashboard de Saúde da Operação" navId="dashboard" />

      {/* Health Indicators */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <HealthCard
          title="Saúde Geral (ISP)"
          value={MOCK_HEALTH_DATA.isp.value.toString()}
          description="Média de todos os projetos"
          status={MOCK_HEALTH_DATA.isp.status}
          icon={TrendingDown}
          trend={MOCK_HEALTH_DATA.isp.trend}
        />
        <HealthCard
          title="Desvio de Custo"
          value={`${MOCK_HEALTH_DATA.cost.value}%`}
          description="Previsto vs. Realizado"
          status={MOCK_HEALTH_DATA.cost.status}
          icon={DollarSign}
        />
        <HealthCard
          title="Aderência ao Prazo"
          value={`${MOCK_HEALTH_DATA.schedule.value}%`}
          description="Tarefas concluídas no prazo"
          status={MOCK_HEALTH_DATA.schedule.status}
          icon={GanttChartSquare}
        />
        <HealthCard
          title="Riscos e Pendências"
          value={MOCK_HEALTH_DATA.risks.value.toString()}
          description="Decisões críticas em aberto"
          status={MOCK_HEALTH_DATA.risks.status}
          icon={ShieldAlert}
        />
        <HealthCard
          title="Índice de Retrabalho"
          value={`${MOCK_HEALTH_DATA.rework.value}%`}
          description="Tarefas reabertas"
          status={MOCK_HEALTH_DATA.rework.status}
          icon={ClipboardX}
        />
        <HealthCard
          title="Carga de Trabalho"
          value={`${MOCK_HEALTH_DATA.workload.value}%`}
          description="Alocação da equipe"
          status={MOCK_HEALTH_DATA.workload.status}
          icon={Users}
        />
      </div>

      {/* Charts & Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <ProjectHealthTrendChart />
        </div>
        <div className="lg:col-span-2">
          <CriticalProjectsList projects={MOCK_HEALTH_DATA.criticalProjects} />
        </div>
      </div>
    </div>
  );
}
