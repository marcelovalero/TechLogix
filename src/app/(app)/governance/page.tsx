'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { StatCard } from '@/components/stat-card';
import { CheckCircle, Clock, ListTodo, Bot, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { tasks as initialTasks } from '@/lib/data';
import type { Task, GovernanceAnalysisResult } from '@/lib/types';
import { analyzeGovernance } from '@/ai/flows/governance-analyst-flow';
import { GovernanceInsightsCard } from './_components/governance-insights-card';
import { format } from 'date-fns';

export default function GovernancePage() {
  const { toast } = useToast();
  const [tasks, setTasks] = React.useState<Task[]>(initialTasks);
  const [analysisResult, setAnalysisResult] = React.useState<GovernanceAnalysisResult | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  React.useEffect(() => {
    try {
      const storedTasks = localStorage.getItem('tasksData');
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      }
    } catch (e) {
      console.error("Failed to load tasks from localStorage", e);
    }
  }, []);

  const handleAnalyze = async () => {
    setIsLoading(true);
    setAnalysisResult(null);
    try {
        const result = await analyzeGovernance({ tasks, currentDate: format(new Date(), 'yyyy-MM-dd') });
        setAnalysisResult(result);
        toast({
            title: "Análise de Governança Concluída!",
            description: "A IA identificou pontos críticos e riscos no seu logbook."
        });
    } catch (error) {
        console.error("Governance analysis failed:", error);
        toast({ variant: 'destructive', title: "Erro na Análise", description: "Não foi possível processar as tarefas." });
    } finally {
        setIsLoading(false);
    }
  };

  const overdueTasks = tasks.filter(t => (new Date(t.date) < new Date()) && t.status !== 'Concluído' && t.status !== 'Arquivado').length;
  const pendingTasks = tasks.filter(t => t.status === 'Pendente' || t.status === 'Aberto').length;
  const completedTasks = tasks.filter(t => t.status === 'Concluído' || t.status === 'Arquivado').length;

  return (
    <>
      <PageHeader title="Governança de Projetos" navId="planning">
        <Button onClick={handleAnalyze} disabled={isLoading}>
          {isLoading ? <Loader2 className="mr-2 animate-spin" /> : <Bot className="mr-2" />}
          Analisar Governança com IA
        </Button>
      </PageHeader>
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard title="Tarefas Atrasadas" value={String(overdueTasks)} icon={Clock} description="Fora do prazo e não concluídas." />
          <StatCard title="Tarefas Pendentes" value={String(pendingTasks)} icon={ListTodo} description="Abertas ou pendentes de ação." />
          <StatCard title="Tarefas Concluídas" value={String(completedTasks)} icon={CheckCircle} description="Finalizadas ou arquivadas." />
        </div>

        {isLoading && (
            <Card>
                <CardContent className="p-6 flex items-center justify-center h-64">
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Loader2 className="w-10 h-10 animate-spin text-primary" />
                    <p className="font-semibold">O Especialista de Governança está analisando o logbook...</p>
                    <p className="text-sm">Isso pode levar alguns instantes.</p>
                </div>
                </CardContent>
            </Card>
        )}

        {analysisResult && <GovernanceInsightsCard result={analysisResult} />}
        
        {!analysisResult && !isLoading && (
             <Card>
                <CardContent className="p-6 flex items-center justify-center h-64">
                <div className="flex flex-col items-center gap-2 text-muted-foreground text-center">
                    <Bot className="w-12 h-12" />
                    <h3 className="text-lg font-semibold">Aguardando Análise</h3>
                    <p className="text-sm max-w-sm">Clique em "Analisar Governança com IA" para que o assistente identifique riscos, ações críticas e sugira mensagens para sua equipe.</p>
                </div>
                </CardContent>
            </Card>
        )}

      </div>
    </>
  );
}
