'use client';

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronLeft, FileText, ClipboardList, 
  Users, BarChart3, PlusCircle 
} from "lucide-react";
import { TasksTable } from "./tasks-table";
import { TaskFilters } from "./task-filters";
import type { Task, Ata, TeamMember } from '@/lib/types';
import { MinutesTable } from './minutes-table';
import { TeamTable } from '@/app/(app)/team/_components/team-table';

type LogbookFilter = 'pendentes' | 'atrasadas' | 'concluidas' | 'todas';

interface ProjectDashboardProps {
  project: { id: string; nome: string; };
  allTasks: Task[];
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
}

export function ProjectDashboard({ 
    project, 
    allTasks, 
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
    onEditMember
}: ProjectDashboardProps) {
  const [activeTab, setActiveTab] = useState('logbook');
  const [filter, setFilter] = useState<LogbookFilter>('pendentes');

  const projectTasks = useMemo(() => allTasks.filter(t => t.project === project.nome), [allTasks, project.nome]);
  const projectAtas = useMemo(() => allAtas.filter(a => a.project === project.nome), [allAtas, project.nome]);
  
  const projectTeamMemberIds = useMemo(() => {
    const memberIds = new Set<string>();
    projectTasks.forEach(task => {
        task.assignees.forEach(assignee => memberIds.add(assignee.member.id));
    });
    return Array.from(memberIds);
  }, [projectTasks]);
  const projectTeamMembers = useMemo(() => allTeamMembers.filter(m => projectTeamMemberIds.includes(m.id)), [allTeamMembers, projectTeamMemberIds]);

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
  
  const tasksConcluidas = useMemo(() => projectTasks.filter(t => t.status === 'Concluído' || t.status === 'Arquivado').length, [projectTasks]);
  const tasksAtrasadas = useMemo(() => projectTasks.filter(t => t.status !== 'Concluído' && t.status !== 'Arquivado' && new Date(t.date).setHours(0, 0, 0, 0) < new Date().setHours(0, 0, 0, 0)).length, [projectTasks]);
  const pendenciasExternas = useMemo(() => projectTasks.filter(t => t.status === 'Pendente' && t.responsibles.some(r => !allTeamMembers.find(m => m.name === r && m.company === 'Berton Engenharia'))).length, [projectTasks, allTeamMembers]);
  const healthPercentage = projectTasks.length > 0 ? (tasksConcluidas / projectTasks.length) * 100 : 100;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={onBack}>
            <ChevronLeft size={20} />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{project.nome}</h1>
            <p className="text-sm text-muted-foreground">Gestão de Governança e Logbook</p>
          </div>
          <Badge variant="secondary">EM ANDAMENTO</Badge>
        </div>
        
        <Button>
          <PlusCircle size={18} className="mr-2" /> Nova Ata de Reunião
        </Button>
      </div>

      <div className="flex gap-2 border-b pb-1">
        <Button 
          variant={activeTab === 'logbook' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('logbook')}
        >
          <ClipboardList size={18} className="mr-2" /> Registro de Tarefas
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
              <TaskFilters currentFilter={filter} setFilter={setFilter} />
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
            <Card>
              <CardHeader><CardTitle>Equipe Envolvida na Obra</CardTitle></CardHeader>
              <CardContent>
                <TeamTable data={projectTeamMembers} onEdit={onEditMember} />
              </CardContent>
            </Card>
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
          <Button variant="outline" className="w-full border-dashed border-primary text-primary hover:bg-primary/5 h-20 flex flex-col gap-1" disabled>
            <span className="text-xs">Rodar Curadoria</span>
            <span className="text-[10px] opacity-70">Análise de IA sobre esta obra</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
