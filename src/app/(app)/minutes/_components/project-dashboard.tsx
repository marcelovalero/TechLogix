'use client';

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronLeft, FileText, ClipboardList, 
  Users, BarChart3, PlusCircle, FileImage, FileClock
} from "lucide-react";
import { TasksTable } from "./tasks-table";
import { TaskFilters } from "./task-filters";
import type { Task, Ata, TeamMember, EntityId, TaskStatus } from '@/lib/types';
import { MinutesTable } from './minutes-table';
import { TeamView, type TeamMetric } from './team-view';
import { EmitirCertificado } from './emitir-certificado';
import { ExecutiveReportDialog } from './executive-report-dialog';
import { PhotoReportDialog } from './photo-report-dialog';
import { LogbookTimeline } from './LogbookTimeline';
import { TimelineFilters } from './timeline-filters';

type LogbookFilter = 'pendentes' | 'atrasadas' | 'concluidas' | 'todas';

interface ProjectDashboardProps {
  project: { id: string; nome: string; client: string; };
  tasks: Task[];
  allAtas: Ata[];
  allTeamMembers: TeamMember[];
  onBack: () => void;
  onUpdateTaskStatus: (taskId: string, status: any) => void;
  onDeleteTask: (taskId: string) => void;
  onViewTask: (task: Task) => void;
  onUnarchiveTask: (taskId: string) => void;
  onViewAta: (ata: Ata) => void;
  onEditAta: (ata: Ata) => void;
  onDeleteAta: (ataId: string) => void;
  onEditMember: (member: TeamMember) => void;
  onAddTask: () => void;
  currentUser: TeamMember;
}

export function ProjectDashboard({ 
    project, 
    tasks, 
    allAtas,
    allTeamMembers,
    onBack, 
    onUpdateTaskStatus, 
    onDeleteTask, 
    onViewTask, 
    onUnarchiveTask,
    onViewAta,
    onEditAta,
    onDeleteAta,
    onEditMember,
    onAddTask,
    currentUser
}: ProjectDashboardProps) {
  const [activeTab, setActiveTab] = useState<'logbook' | 'atas' | 'equipe' | 'timeline'>('logbook');
  const [filter, setFilter] = useState<LogbookFilter>('pendentes');
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isPhotoReportOpen, setIsPhotoReportOpen] = useState(false);
  const [timelineFilters, setTimelineFilters] = useState<string[]>(['all']);

  const projectTasks = tasks;
  const projectAtas = useMemo(() => allAtas.filter(a => a.project === project.nome), [allAtas, project.nome]);
  
  const teamMetrics = useMemo((): TeamMetric[] => {
    const memberMetrics: Map<string, TeamMetric> = new Map();
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    projectTasks.forEach(task => {
        (task.assignees || []).forEach(assignee => {
            if (assignee.member && !memberMetrics.has(assignee.member.id)) {
                memberMetrics.set(assignee.member.id, {
                    member: assignee.member,
                    totalPendentes: 0,
                    totalAtrasadas: 0,
                });
            }
        });
    });

    projectTasks.forEach(task => {
        const isPendente = task.status !== 'Concluído' && task.status !== 'Arquivado';
        if (isPendente) {
            const isAtrasada = new Date(task.date).setHours(0, 0, 0, 0) < hoje.getTime();
            (task.assignees || []).forEach(assignee => {
                if (assignee.member && memberMetrics.has(assignee.member.id)) {
                    const metric = memberMetrics.get(assignee.member.id)!;
                    metric.totalPendentes++;
                    if (isAtrasada) {
                        metric.totalAtrasadas++;
                    }
                }
            });
        }
    });

    return Array.from(memberMetrics.values());
  }, [projectTasks]);

  const filteredTasks = useMemo(() => {
    const hoje = new Date().setHours(0, 0, 0, 0);
    switch (filter) {
      case 'concluidas':
        return projectTasks.filter(t => t.status === 'Concluído' || t.status === 'Arquivado');
      case 'atrasadas':
        return projectTasks.filter(t => t.status !== 'Concluído' && t.status !== 'Arquivado' && new Date(t.date).setHours(0, 0, 0, 0) < hoje);
      case 'todas':
        return projectTasks;
      case 'pendentes':
      default:
        return projectTasks.filter(t => t.status !== 'Concluído' && t.status !== 'Arquivado');
    }
  }, [projectTasks, filter]);

  const filteredTimelineTasks = useMemo(() => {
    if (timelineFilters.includes('all')) {
        return projectTasks;
    }

    const statusFilters = timelineFilters.filter(f => ['pendente', 'concluido'].includes(f));
    const contentFilters = timelineFilters.filter(f => ['hasPhoto', 'hasMeasurement'].includes(f));
    
    const nonFinalStates: TaskStatus[] = ['Aberto', 'Em Andamento', 'Pendente'];
    const finalStates: TaskStatus[] = ['Concluído', 'Arquivado'];

    return projectTasks.filter(task => {
        let statusMatch = true;
        if (statusFilters.length > 0) {
            statusMatch = statusFilters.some(filter => {
                if (filter === 'pendente') return nonFinalStates.includes(task.status);
                if (filter === 'concluido') return finalStates.includes(task.status);
                return false;
            });
        }
        
        let contentMatch = true;
        if (contentFilters.length > 0) {
            contentMatch = contentFilters.every(filter => {
                if (filter === 'hasPhoto') return task.attachments && task.attachments.length > 0;
                if (filter === 'hasMeasurement') return !!task.technicalSpecs;
                return false;
            });
        }
        
        return statusMatch && contentMatch;
    });
}, [projectTasks, timelineFilters]);
  
  const tasksConcluidas = useMemo(() => projectTasks.filter(t => t.status === 'Concluído' || t.status === 'Arquivado').length, [projectTasks]);
  const tasksAtrasadas = useMemo(() => projectTasks.filter(t => t.status !== 'Concluído' && t.status !== 'Arquivado' && new Date(t.date).setHours(0, 0, 0, 0) < new Date().setHours(0, 0, 0, 0)).length, [projectTasks]);
  const pendenciasExternas = useMemo(() => teamMetrics.filter(m => m.member.company !== 'Berton Engenharia').reduce((acc, curr) => acc + curr.totalPendentes, 0), [teamMetrics]);
  const healthPercentage = projectTasks.length > 0 ? (tasksConcluidas / projectTasks.length) * 100 : 100;

  return (
    <>
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={onBack}>
            <ChevronLeft size={18} className="mr-2" />
            Voltar para Obras
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{project.nome}</h1>
            <p className="text-sm text-muted-foreground">Gestão de Governança e Logbook</p>
          </div>
          <Badge variant="secondary">EM ANDAMENTO</Badge>
        </div>
        
        <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => setIsReportOpen(true)}>
                <FileText size={18} className="mr-2" />
                Relatório Executivo
            </Button>
             <Button variant="outline" onClick={() => setIsPhotoReportOpen(true)}>
                <FileImage size={18} className="mr-2" />
                Relatório Fotográfico
            </Button>
            <Button onClick={onAddTask}>
            <PlusCircle size={18} className="mr-2" /> Nova Tarefa
            </Button>
        </div>
      </div>

      <div className="flex gap-2 border-b pb-1">
        <Button 
          variant={activeTab === 'logbook' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('logbook')}
        >
          <ClipboardList size={18} className="mr-2" /> Registro de Tarefas
        </Button>
        <Button 
          variant={activeTab === 'timeline' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('timeline')}
        >
          <FileClock size={18} className="mr-2" /> Linha do Tempo
        </Button>
        <Button 
          variant={activeTab === 'atas' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('atas')}
        >
          <FileText size={18} className="mr-2" /> Atas & Autodoc
        </Button>
        <Button 
          variant={activeTab === 'equipe' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('equipe')}
        >
          <Users size={18} className="mr-2" /> Equipe e Externos
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-4">
          {activeTab === 'logbook' && (
            <>
              <TaskFilters 
                currentFilter={filter} 
                setFilter={setFilter} 
                onAddTask={onAddTask}
              />
              <TasksTable 
                data={filteredTasks}
                isUrgencyView={filter !== 'concluidas'}
                isArchivedView={filter === 'concluidas'}
                onUpdateTaskStatus={onUpdateTaskStatus}
                onDeleteTask={onDeleteTask}
                onViewTask={onViewTask}
                onUnarchiveTask={onUnarchiveTask}
              />
            </>
          )}
          {activeTab === 'atas' && (
            <Card>
              <CardHeader><CardTitle>Histórico de Atas da Obra</CardTitle></CardHeader>
              <CardContent>
                <MinutesTable data={projectAtas} onView={onViewAta} onEdit={onEditAta} onDelete={onDeleteAta} />
              </CardContent>
            </Card>
          )}
           {activeTab === 'equipe' && (
             <TeamView teamData={teamMetrics} />
          )}
           {activeTab === 'timeline' && (
            <>
              <TimelineFilters onFilterChange={setTimelineFilters} />
              <LogbookTimeline tasks={filteredTimelineTasks} />
            </>
           )}
        </div>

        <div className="space-y-4">
          <Card className="bg-card/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <BarChart3 size={16} /> Saúde da Obra
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">Concluído</span>
                <span className="text-sm font-bold">{healthPercentage.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: `${healthPercentage}%` }}></div>
              </div>
              
              <div className="pt-4 space-y-2">
                <div className="flex justify-between text-xs">
                  <span>Tarefas Atrasadas:</span>
                  <span className="font-bold text-destructive">{tasksAtrasadas}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>Pendências Externas:</span>
                  <span className="font-bold text-amber-500">{pendenciasExternas}</span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {(currentUser.role === 'Admin' || currentUser.role.includes('Gestor')) && (
            <EmitirCertificado projectId={project.id} userId={currentUser.id} />
          )}
        </div>
      </div>
    </div>
    <ExecutiveReportDialog 
        open={isReportOpen}
        onOpenChange={setIsReportOpen}
        projectId={project.id}
    />
     <PhotoReportDialog
        open={isPhotoReportOpen}
        onOpenChange={setIsPhotoReportOpen}
        project={{ name: project.nome, client: project.client }}
        tasks={projectTasks}
      />
    </>
  );
}
