'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScheduleTable } from './_components/schedule-table';
import { scheduleTasks as initialScheduleTasks } from '@/lib/schedule-data';
import type { ScheduleTask, ScheduleAuditResult } from '@/lib/types';
import { AddMeetingLinkDialog } from './_components/add-meeting-link-dialog';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Bot, Loader2 } from 'lucide-react';
import { auditSchedule } from '@/ai/flows/schedule-auditor-flow';
import { ScheduleAuditDashboard } from './_components/schedule-audit-dashboard';

export default function SchedulePage() {
  const [tasks, setTasks] = React.useState<ScheduleTask[]>(initialScheduleTasks);
  const [taskForLink, setTaskForLink] = React.useState<ScheduleTask | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [analysisResult, setAnalysisResult] = React.useState<ScheduleAuditResult | null>(null);
  const { toast } = useToast();

  // Load state from localStorage on initial render
  React.useEffect(() => {
    try {
      const storedTasks = localStorage.getItem('scheduleTasksData');
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      }
    } catch (e) {
      console.error("Failed to load schedule tasks from localStorage", e);
    }
  }, []);

  // Save state to localStorage whenever it changes
  React.useEffect(() => {
    try {
      localStorage.setItem('scheduleTasksData', JSON.stringify(tasks));
    } catch (e) {
      console.error("Failed to save schedule tasks to localStorage", e);
    }
  }, [tasks]);

  const updateTaskInTree = (
    nodes: ScheduleTask[],
    taskId: number,
    updates: Partial<ScheduleTask>
  ): ScheduleTask[] => {
    return nodes.map((node) => {
      if (node.id === taskId) {
        return { ...node, ...updates };
      }
      if (node.children) {
        return {
          ...node,
          children: updateTaskInTree(node.children, taskId, updates),
        };
      }
      return node;
    });
  };

  const handleSaveLink = (taskId: number, link: string) => {
    setTasks((prevTasks) =>
      updateTaskInTree(prevTasks, taskId, { meetingLink: link })
    );
     toast({
      title: 'Link Adicionado',
      description: 'O link da reunião foi salvo com sucesso na tarefa.',
    });
  };

  const handleAnalyzeSchedule = async () => {
    setIsLoading(true);
    setAnalysisResult(null);
    try {
      const result = await auditSchedule({ schedule: tasks });
      setAnalysisResult(result);
      toast({
        title: 'Auditoria Concluída!',
        description: 'O assistente analisou o cronograma em busca de inconsistências e insights de performance.'
      });
    } catch (error) {
      console.error("Schedule audit failed:", error);
      toast({
        variant: 'destructive',
        title: 'Erro na Auditoria',
        description: 'Não foi possível analisar o cronograma. Tente novamente mais tarde.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleTranscribeRequest = (task: ScheduleTask) => {
    toast({
        title: 'Funcionalidade Movida',
        description: 'A análise de reuniões agora está centralizada no Logbook > Atas de Reunião.'
    })
  }


  return (
    <>
      <PageHeader title="Auditoria de Cronograma" navId="planning">
        <Button onClick={handleAnalyzeSchedule} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 animate-spin" />
          ) : (
            <Bot className="mr-2" />
          )}
          {isLoading ? 'Analisando...' : 'Auditar Cronograma com IA'}
        </Button>
      </PageHeader>
      
      <div className="space-y-6">
        {isLoading && (
          <Card>
            <CardContent className="p-6 flex items-center justify-center h-64">
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
                <p className="font-semibold">O Assistente está auditando o cronograma...</p>
                <p className="text-sm">Isso pode levar alguns instantes.</p>
              </div>
            </CardContent>
          </Card>
        )}
        
        {analysisResult && (
          <ScheduleAuditDashboard result={analysisResult} />
        )}

        <Card>
          <CardHeader>
            <CardTitle>Cronograma do Projeto</CardTitle>
            <CardDescription>
              Visão detalhada de todas as tarefas do projeto. Os dados de baseline e contagem de revisões são usados pela IA para análise de performance.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScheduleTable
              data={tasks}
              onSetMeetingLink={setTaskForLink}
              onTranscribe={handleTranscribeRequest}
            />
          </CardContent>
        </Card>
      </div>

      <AddMeetingLinkDialog
        open={!!taskForLink}
        onOpenChange={(open) => !open && setTaskForLink(null)}
        task={taskForLink}
        onSave={handleSaveLink}
      />
    </>
  );
}
