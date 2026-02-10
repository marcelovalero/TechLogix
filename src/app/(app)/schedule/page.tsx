'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScheduleTable } from './_components/schedule-table';
import type { ScheduleTask, ScheduleAuditResult, EntityId, ExecutionTask, DesignTask } from '@/lib/types';
import type { ParsedSchedule } from '@/services/scheduleParser';
import { AddMeetingLinkDialog } from './_components/add-meeting-link-dialog';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Bot, Loader2, RotateCw } from 'lucide-react';
import { auditSchedule } from '@/ai/flows/schedule-auditor-flow';
import { ScheduleAuditDashboard } from './_components/schedule-audit-dashboard';
import { StrategySimulator } from './_components/strategy-simulator';
import { ProjectUploadZone } from './_components/project-upload-zone';
import { differenceInDays, parse } from 'date-fns';
import { scheduleAuditService, type AuditIssue } from '@/services/scheduleAuditService';
import { AuditReport } from './_components/AuditReport';
import { ScheduleTypeToggle } from './_components/schedule-type-toggle';

const mockExecutionTasks: ExecutionTask[] = [
    {
        id: '100',
        type: 'EXECUTION',
        name: 'Execução Alvenaria - Pavimento 1',
        start: '2026-08-16',
        end: '2026-09-15',
        progress: 20,
        duration: '20 dias',
        linkedFVS: 'FVS_ALV_01',
        resource: 'Equipe Alvenaria A',
    },
    {
        id: '101',
        type: 'EXECUTION',
        name: 'Execução Elétrica - Pavimento 1',
        start: '2026-09-16',
        end: '2026-10-10',
        progress: 0,
        duration: '15 dias',
        linkedFVS: 'FVS_ELE_01',
        predecessors: '100',
        resource: 'Eletro Service',
    },
];

export default function SchedulePage() {
  const [parsedSchedule, setParsedSchedule] = React.useState<ParsedSchedule | null>(null);
  const [designTasks, setDesignTasks] = React.useState<DesignTask[]>([]);
  const [executionTasks, setExecutionTasks] = React.useState<ExecutionTask[]>(mockExecutionTasks);
  const [taskForLink, setTaskForLink] = React.useState<ScheduleTask | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [analysisResult, setAnalysisResult] = React.useState<ScheduleAuditResult | null>(null);
  const [auditIssues, setAuditIssues] = React.useState<AuditIssue[] | null>(null);
  const [scheduleType, setScheduleType] = React.useState<'DESIGN' | 'EXECUTION'>('DESIGN');
  const { toast } = useToast();

  const adaptParsedDataToDisplay = (data: ParsedSchedule): DesignTask[] => {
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
            type: 'DESIGN',
            name: task.name,
            start: task.start,
            end: task.end,
            predecessors: task.predecessors.join('; '),
            duration: `${duration} dias`,
            progress: task.isCritical ? 100 : 50,
        }
    });
  }

  const handleDataParsed = (data: ParsedSchedule) => {
    setParsedSchedule(data);
    
    const issues = scheduleAuditService.runFullDiagnostic(data.tasks);
    if(issues.length > 0) {
      setAuditIssues(issues);
      toast({
        variant: "destructive",
        title: "Auditoria Encontrou Problemas!",
        description: `Foram encontradas ${issues.length} inconsistências na lógica do cronograma. Revise-as antes de simular.`
      });
    }

    const adaptedTasks = adaptParsedDataToDisplay(data);
    setDesignTasks(adaptedTasks);
    setScheduleType('DESIGN');
    toast({
      title: 'Cronograma Carregado!',
      description: `Projeto "${data.projectName}" foi extraído com sucesso.`,
    });
  };
  
  const handleReset = () => {
    setParsedSchedule(null);
    setDesignTasks([]);
    setAnalysisResult(null);
    setAuditIssues(null);
    setIsLoading(false);
  }

  const updateTaskInTree = (
    nodes: ScheduleTask[],
    taskId: EntityId,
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

  const handleSaveLink = (taskId: EntityId, link: string) => {
    const updater = (prevTasks: ScheduleTask[]) => updateTaskInTree(prevTasks, taskId, { meetingLink: link });

    if (designTasks.some(t => t.id === taskId)) {
      setDesignTasks(updater as (prev: DesignTask[]) => DesignTask[]);
    }
    if (executionTasks.some(t => t.id === taskId)) {
      setExecutionTasks(updater as (prev: ExecutionTask[]) => ExecutionTask[]);
    }

     toast({
      title: 'Link Adicionado',
      description: 'O link da reunião foi salvo com sucesso na tarefa.',
    });
  };

  const handleAnalyzeSchedule = async () => {
    const tasksToAnalyze = scheduleType === 'DESIGN' ? designTasks : executionTasks;
    if (!tasksToAnalyze.length) return;
    setIsLoading(true);
    setAnalysisResult(null);
    try {
      const result = await auditSchedule({ schedule: tasksToAnalyze });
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
  
  const displayTasks = scheduleType === 'DESIGN' ? designTasks : executionTasks;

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
        <div className="flex gap-2">
            <Button onClick={handleReset} variant="outline">
                <RotateCw className="mr-2"/>
                Novo Cronograma
            </Button>
            <Button onClick={handleAnalyzeSchedule} disabled={isLoading || displayTasks.length === 0}>
            {isLoading ? (
                <Loader2 className="mr-2 animate-spin" />
            ) : (
                <Bot className="mr-2" />
            )}
            {isLoading ? 'Analisando...' : 'Auditar Cronograma com IA'}
            </Button>
        </div>
      </PageHeader>
      
      <div className="space-y-6">
        <ScheduleTypeToggle current={scheduleType} onToggle={setScheduleType} />
      
        {auditIssues && <AuditReport issues={auditIssues} />}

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
          <StrategySimulator scheduleTasks={displayTasks} project={parsedSchedule} />
        )}

        <Card>
          <CardHeader>
            <CardTitle>Cronograma de {scheduleType === 'DESIGN' ? 'Projetos' : 'Execução'}</CardTitle>
            <CardDescription>
              Visão detalhada de todas as tarefas da fase de {scheduleType === 'DESIGN' ? 'design e planejamento' : 'execução em campo'}.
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
