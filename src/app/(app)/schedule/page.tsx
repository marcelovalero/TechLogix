'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScheduleTable } from './_components/schedule-table';
import type { ScheduleTask as DisplayTask, ScheduleAuditResult, EntityId } from '@/lib/types';
import type { ParsedSchedule } from '@/services/scheduleParser';
import { AddMeetingLinkDialog } from './_components/add-meeting-link-dialog';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Bot, Loader2 } from 'lucide-react';
import { auditSchedule } from '@/ai/flows/schedule-auditor-flow';
import { ScheduleAuditDashboard } from './_components/schedule-audit-dashboard';
import { StrategySimulator } from './_components/strategy-simulator';
import { ProjectUploadZone } from './_components/project-upload-zone';
import { differenceInDays, parse } from 'date-fns';

export default function SchedulePage() {
  const [parsedSchedule, setParsedSchedule] = React.useState<ParsedSchedule | null>(null);
  const [displayTasks, setDisplayTasks] = React.useState<DisplayTask[]>([]);
  const [taskForLink, setTaskForLink] = React.useState<DisplayTask | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [analysisResult, setAnalysisResult] = React.useState<ScheduleAuditResult | null>(null);
  const { toast } = useToast();

  const adaptParsedDataToDisplay = (data: ParsedSchedule): DisplayTask[] => {
    return data.tasks.map(task => {
        let duration = 0;
        try {
            const start = new Date(task.start);
            const end = new Date(task.end);
            duration = differenceInDays(end, start);
        } catch(e) {
            console.error("Could not parse dates to calculate duration", e);
        }

        return {
            id: task.id,
            name: task.name,
            start: task.start,
            end: task.end,
            predecessors: task.predecessors.join('; '),
            duration: `${duration} dias`,
            progress: task.isCritical ? 100 : 50, // Mock progress based on critical path
        }
    });
  }

  const handleDataParsed = (data: ParsedSchedule) => {
    setParsedSchedule(data);
    const adaptedTasks = adaptParsedDataToDisplay(data);
    setDisplayTasks(adaptedTasks);
    toast({
      title: 'Cronograma Carregado!',
      description: `Projeto "${data.projectName}" foi extraído com sucesso.`,
    });
  };

  const updateTaskInTree = (
    nodes: DisplayTask[],
    taskId: EntityId,
    updates: Partial<DisplayTask>
  ): DisplayTask[] => {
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

  const handleSaveLink = (taskId: EntityId, link: string) => {
    setDisplayTasks((prevTasks) =>
      updateTaskInTree(prevTasks, taskId, { meetingLink: link })
    );
     toast({
      title: 'Link Adicionado',
      description: 'O link da reunião foi salvo com sucesso na tarefa.',
    });
  };

  const handleAnalyzeSchedule = async () => {
    if (!displayTasks) return;
    setIsLoading(true);
    setAnalysisResult(null);
    try {
      // @ts-ignore
      const result = await auditSchedule({ schedule: displayTasks });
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
  
  const handleTranscribeRequest = (task: DisplayTask) => {
    toast({
        title: 'Funcionalidade Movida',
        description: 'A análise de reuniões agora está centralizada no Logbook > Atas de Reunião.'
    })
  }

  if (!parsedSchedule) {
     return (
      <>
        <PageHeader title="Auditoria de Cronograma" navId="planning" />
        <ProjectUploadZone onDataParsed={handleDataParsed} />
      </>
    );
  }

  return (
    <>
      <PageHeader title={`Cronograma: ${parsedSchedule.projectName}`} navId="planning">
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

        {analysisResult && (
          <StrategySimulator scheduleTasks={displayTasks} />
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
              data={displayTasks}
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
