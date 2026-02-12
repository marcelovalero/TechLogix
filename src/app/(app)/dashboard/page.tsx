'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Radio, Bot } from "lucide-react";
import { tasks as initialTasks } from '@/lib/data';
import type { Task, SyncStatus } from '@/lib/types';
import { storageService } from '@/services/storageService';
import { ScheduleEvolutionChart } from './_components/project-health-trend-chart';
import { FlowlineChart } from './_components/flowline-chart';
import { cn } from '@/lib/utils';
import { SyncStatusMonitor } from './_components/sync-status-monitor';
import { IntegrityAuditDashboard } from './_components/integrity-audit-dashboard';

// Local component for metric display
const MetricCard = ({ label, value, status }: { label: string; value: string; status: 'success' | 'warning' | 'danger' }) => {
    const statusClasses = {
        success: 'text-health-good',
        warning: 'text-health-warning',
        danger: 'text-health-danger',
    };
    return (
        <div className="bg-secondary/50 p-3 rounded-lg border border-border/50">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className={cn("text-xl font-bold", statusClasses[status])}>{value}</p>
        </div>
    );
};

// Local component for notification items
const NotificationItem = ({ task, trigger, status, to }: { task: string; trigger: string; status: 'SENT' | 'WAITING'; to: string }) => {
    return (
        <div className="p-3 bg-secondary/50 border border-border/50 rounded-lg">
            <div className="flex justify-between items-start mb-1">
                <p className="text-sm font-bold text-foreground">{task}</p>
                {status === 'SENT' ? (
                    <span className="text-[9px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded font-bold uppercase flex items-center gap-1">
                        <Radio className="w-3 h-3 animate-pulse" /> Enviado
                    </span>
                ) : (
                     <span className="text-[9px] bg-muted px-2 py-0.5 rounded font-bold uppercase">
                        Aguardando
                    </span>
                )}
            </div>
            <p className="text-xs text-muted-foreground">Para: <span className="font-medium text-foreground/80">{to}</span></p>
            <p className="text-[10px] text-muted-foreground/70 mt-1">Gatilho: {trigger}</p>
        </div>
    );
};

// Mock data for SyncStatusMonitor
const lastSyncs: SyncStatus[] = [
    { id: 'sync1', taskName: 'Verificação Alvenaria Pav. 3', time: 'Há 5 min', user: 'Eng. Thais', ic: 98.5, status: 'PENDENTE_CORRECAO' },
    { id: 'sync2', taskName: 'FVS Concretagem Laje', time: 'Há 45 min', user: 'Eng. Marcos', ic: 100, status: 'APROVADO' },
];


export default function GlobalDashboard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  useEffect(() => {
    const storedTasks = storageService.get<Task[]>('tasks') || initialTasks;
    setTasks(storedTasks);
  }, []);

  return (
    <div className="space-y-6">
       <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground font-headline">Cockpit de Governança</h1>
          <p className="text-muted-foreground">Integridade Físico-Financeira e Fluxo de Produção</p>
        </div>
        <div className="bg-card/70 px-4 py-2 rounded-lg border border-border">
          <span className="text-[10px] text-muted-foreground uppercase block font-bold">Status Global</span>
          <span className="text-health-good font-black">EM CONFORMIDADE</span>
        </div>
      </header>

      <IntegrityAuditDashboard />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="text-primary" /> Curva S: Planejado vs. Realizado
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ScheduleEvolutionChart />
                    <div className="mt-4 grid grid-cols-3 gap-4">
                    <MetricCard label="IDP (Prazo)" value="0.92" status="warning" />
                    <MetricCard label="IDC (Custo)" value="1.05" status="success" />
                    <MetricCard label="Desvio Total" value="-8.5%" status="warning" />
                    </div>
                </CardContent>
            </Card>
          
            <FlowlineChart tasks={tasks} />
        </div>

        <div className="space-y-6">
          <SyncStatusMonitor lastSyncs={lastSyncs} />

          <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Radio className="text-primary" /> Gatilhos de Precedência
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <NotificationItem 
                task="Reboco Interno" 
                trigger="80% Alvenaria" 
                status="SENT" 
                to="Gesso & Arte Ltda" 
              />
              <NotificationItem 
                task="Instalação Cristais" 
                trigger="90% Pintura" 
                status="WAITING" 
                to="Vidros Prime" 
              />
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
                <CardTitle className="text-sm font-bold text-primary flex items-center gap-2">
                    <Bot /> Insight da IA Berton
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-xs text-foreground/80 leading-relaxed italic">
                  "A curva de avanço está 8% abaixo do previsto, mas a Linha de Balanço mostra que a equipe de pintura recuperará 3 dias se for mobilizada 48h antes do planejado. Alerta de precedência já enviado para garantir este ganho."
                </p>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
