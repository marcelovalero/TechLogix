'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, FileSearch, BarChart3, ArrowUpRight } from "lucide-react";
import { tasks as initialTasks, atas as initialAtas, teamMembers as initialTeamMembers } from '@/lib/data';
import type { Task, Ata, TeamMember } from '@/lib/types';
import { storageService } from '@/services/storageService';
import { StorageHealthCard } from './_components/storage-health-card';
import { ScheduleEvolutionChart } from './_components/project-health-trend-chart';
import { FlowlineChart } from './_components/flowline-chart';


export default function GlobalDashboard() {
  const [metrics, setMetrics] = React.useState({
    totalAtrasos: 0,
    totalAtasPendentes: 0,
    atrasosPorObra: [] as { id: string; nome: string; lider: string; qtdAtrasos: number }[],
  });
  const [tasks, setTasks] = React.useState<Task[]>(initialTasks);

  React.useEffect(() => {
    const storedTasks = storageService.get<Task[]>('tasks') || initialTasks;
    setTasks(storedTasks);
    const storedAtas = storageService.get<Ata[]>('atasData') || initialAtas;
    const storedMembers = storageService.get<TeamMember[]>('teamMembersData') || initialTeamMembers;

    const hoje = new Date();
    const atrasadas = storedTasks.filter(t => new Date(t.date) < hoje && t.status !== 'Concluído' && t.status !== 'Arquivado');
    const atasPendentes = storedAtas.filter(a => a.status === 'Pendente');

    const atrasosPorObra = atrasadas.reduce((acc, task) => {
        if (!acc[task.project]) {
            acc[task.project] = {
                id: task.project,
                nome: task.project,
                lider: storedMembers.find(m => m.role.includes('Gestor'))?.name || 'N/A',
                qtdAtrasos: 0,
            };
        }
        acc[task.project].qtdAtrasos++;
        return acc;
    }, {} as Record<string, { id: string, nome: string, lider: string, qtdAtrasos: number }>);

    setMetrics({
        totalAtrasos: atrasadas.length,
        totalAtasPendentes: atasPendentes.length,
        atrasosPorObra: Object.values(atrasosPorObra).sort((a, b) => b.qtdAtrasos - a.qtdAtrasos).slice(0, 5),
    });
  }, []);

  return (
    <div className="p-1 md:p-8 space-y-8 bg-background min-h-screen text-foreground">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Painel de Governança</h1>
        <p className="text-muted-foreground">Consolidado estratégico de todas as unidades Berton.</p>
      </header>

      <StorageHealthCard />

      {/* Cards de Métricas Rápidas */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-card border-destructive/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold uppercase text-destructive">Total de Atrasos</CardTitle>
            <AlertCircle className="text-destructive" size={18} />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-destructive-foreground">{metrics.totalAtrasos}</div>
            <p className="text-[10px] text-destructive/60 mt-1 uppercase font-bold">Ações urgentes necessárias</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold uppercase text-muted-foreground">Curadorias Pendentes</CardTitle>
            <FileSearch className="text-primary" size={18} />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{metrics.totalAtasPendentes}</div>
            <p className="text-[10px] text-muted-foreground mt-1 uppercase font-bold">Atas aguardando revisão</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold uppercase text-muted-foreground">Eficiência Semanal</CardTitle>
            <BarChart3 className="text-health-good" size={18} />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-health-good-foreground">92%</div>
            <p className="text-[10px] text-health-good/60 mt-1 uppercase font-bold">+4% em relação a semana passada</p>
          </CardContent>
        </Card>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ScheduleEvolutionChart />
          {/* Seção de Alerta: Top 5 Projetos Críticos */}
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="p-4 border-b border-border bg-secondary/20">
              <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Ranking de Criticidade</h2>
            </div>
            <div className="divide-y divide-border">
              {metrics.atrasosPorObra.map((obra) => (
                <div key={obra.id} className="flex items-center justify-between p-4 hover:bg-secondary/40 transition-colors group">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold">{obra.nome}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-tighter">Engenheiro Responsável: {obra.lider}</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <span className="text-xs font-bold text-destructive">{obra.qtdAtrasos} atrasos</span>
                    </div>
                    <ArrowUpRight className="text-muted-foreground group-hover:text-primary transition-colors" size={16} />
                  </div>
                </div>
              ))}
            </div>
          </div>
       </div>

        <FlowlineChart tasks={tasks} />

    </div>
  );
}
