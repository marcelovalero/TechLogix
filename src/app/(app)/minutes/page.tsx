'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { tasks as initialTasks, atas as initialAtas, teamMembers as initialTeamMembers } from '@/lib/data';
import type { Task, TaskStatus, Ata, Assignee, MeetingProcessingResult, TeamMember, PortfolioProject } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { PlusCircle, NotebookPen, Bell, Video } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { WeeklyMeetingAgenda } from './_components/weekly-meeting-agenda';
import { EditTaskDialog } from './_components/edit-task-dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TaskDialog } from './_components/task-dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { MinutesTable } from './_components/minutes-table';
import { EditMinuteDialog } from './_components/edit-minute-dialog';
import { MinuteDetailsDialog } from './_components/minute-details-dialog';
import { BotIcon } from '@/components/icons/bot-icon';
import { ProcessVideoDialog } from './_components/process-video-dialog';
import { CurationView } from './_components/curation-view';
import { ProjectSelector } from './_components/project-selector';
import { ProjectDashboard } from './_components/project-dashboard';
import { EditMemberDialog } from '@/app/(app)/team/_components/edit-member-dialog';
import { TasksTable } from './_components/tasks-table';
import { TaskFilters } from './_components/task-filters';
import { storageService } from '@/services/storageService';
import { projectService } from '@/services/projectService';
import { taskService } from '@/services/taskService';
import { dataAdapter } from '@/services/dataAdapter';

export type LogbookFilter = 'pendentes' | 'atrasadas' | 'concluidas' | 'todas';

// Mock current user
const currentUser: TeamMember = initialTeamMembers.find(m => m.id === 'TM02') ?? initialTeamMembers[0];

export default function LogbookPage() {
  const { toast } = useToast();
  
  // State for Tasks
  const [tasks, setTasks] = React.useState<Task[]>(initialTasks);
  const [projectTasks, setProjectTasks] = React.useState<Task[]>([]);
  const [taskToView, setTaskToView] = React.useState<Task | null>(null);
  const [taskToEdit, setTaskToEdit] = React.useState<Task | null>(null);
  const [isEditTaskOpen, setIsEditTaskOpen] = React.useState(false);
  const [taskToDelete, setTaskToDelete] = React.useState<Task | null>(null);
  const [hasTaskNotification, setHasTaskNotification] = React.useState(false);

  // State for Atas
  const [atas, setAtas] = React.useState<Ata[]>(initialAtas);
  const [ataToView, setAtaToView] = React.useState<Ata | null>(null);
  const [ataToEdit, setAtaToEdit] = React.useState<Ata | null>(null);
  const [isEditAtaOpen, setIsEditAtaOpen] = React.useState(false);
  
  // State for Team Members
  const [allTeamMembers, setAllTeamMembers] = React.useState<TeamMember[]>(initialTeamMembers);
  const [memberToEdit, setMemberToEdit] = React.useState<TeamMember | null>(null);
  const [isEditMemberOpen, setIsEditMemberOpen] = React.useState(false);

  // State for IA Dialogs and Curation
  const [isWeeklyMeetingOpen, setIsWeeklyMeetingOpen] = React.useState(false);
  const [isProcessVideoOpen, setIsProcessVideoOpen] = React.useState(false);
  const [ataToCure, setAtaToCure] = React.useState<Ata | null>(null);
  const [resultToCure, setResultToCure] = React.useState<MeetingProcessingResult | null>(null);
  const [liveMeetingId, setLiveMeetingId] = React.useState<string | null>(null);

  // New state for project view
  const [selectedProject, setSelectedProject] = React.useState<{id: string, nome: string, client: string} | null>(null);
  
  // State for the main tasks view filter
  const [logbookFilter, setLogbookFilter] = React.useState<LogbookFilter>('pendentes');
  

  const triggerNotification = () => {
    storageService.save('new-task-notification', 'true');
    window.dispatchEvent(new Event('task-notification'));
    setHasTaskNotification(true);
  };

  // Load state from localStorage on initial render
  React.useEffect(() => {
    const storedTasks = storageService.get<Task[]>('tasks');
    if (storedTasks) setTasks(storedTasks);
    
    const storedAtas = storageService.get<Ata[]>('atasData');
    if (storedAtas) setAtas(storedAtas);

    const storedMembers = storageService.get<TeamMember[]>('teamMembersData');
    if (storedMembers) setAllTeamMembers(storedMembers);
  }, []);
  
    // Fetch project-specific tasks when a project is selected
  React.useEffect(() => {
    const loadProjectTasks = async () => {
      if (selectedProject) {
        const fetchedTasks = await taskService.getTasksByProject(selectedProject.id, currentUser.id, currentUser.role);
        setProjectTasks(fetchedTasks);
      } else {
        setProjectTasks([]);
      }
    };
    loadProjectTasks();
  }, [selectedProject, tasks, currentUser.id, currentUser.role]);


  // Save non-task state to localStorage whenever it changes
  React.useEffect(() => {
    storageService.save('atasData', atas);
  }, [atas]);

  React.useEffect(() => {
    storageService.save('teamMembersData', allTeamMembers);
  }, [allTeamMembers]);
  
  // --- Task Management ---
  const handleOpenEditTaskDialog = (task: Task | null = null) => {
    setTaskToEdit(task);
    setIsEditTaskOpen(true);
  };

  const handleUpdateTask = (updatedTask: Task) => {
    dataAdapter.saveTask(updatedTask);
    setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
    triggerNotification();
  };

  const handleSaveTask = (task: Task) => {
    dataAdapter.saveTask(task);
    setTasks(prev => {
      const exists = prev.some(t => t.id === task.id);
      if (exists) {
        return prev.map(t => (t.id === task.id ? task : t));
      }
      triggerNotification();
      return [task, ...prev];
    });
  };
  
  const handleSaveTasksFromAgenda = (newTasks: Task[]) => {
    dataAdapter.saveTasks(newTasks);
    setTasks(prev => [...newTasks, ...prev]);
  };
  
  const handleUpdateTaskStatus = (taskId: string, status: TaskStatus) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      const updatedTask = { ...task, status };
      dataAdapter.saveTask(updatedTask);
      setTasks(prev => prev.map(t => t.id === taskId ? updatedTask : t));
      triggerNotification();
    }
  };

  const handleDeleteTask = (taskId: string) => {
    const newTasks = tasks.filter(t => t.id !== taskId);
    storageService.save('tasks', newTasks); // Directly update storage on delete
    setTasks(newTasks);
    toast({
      title: 'Tarefa Excluída',
      description: 'A tarefa foi removida com sucesso.',
    });
  };
  
  const handleArchiveTask = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      const updatedTask = { ...task, status: 'Arquivado' as TaskStatus };
      dataAdapter.saveTask(updatedTask);
      setTasks(prev => prev.map(t => (t.id === taskId ? updatedTask : t)));
      toast({ title: 'Tarefa Arquivada' });
      triggerNotification();
    }
  };
  
  const handleUnarchiveTask = (taskId: string) => {
     const task = tasks.find(t => t.id === taskId);
    if (task) {
      const updatedTask = { ...task, status: 'Aberto' as TaskStatus };
      dataAdapter.saveTask(updatedTask);
      setTasks(prev => prev.map(t => (t.id === taskId ? updatedTask : t)));
      toast({ title: 'Tarefa Restaurada' });
      triggerNotification();
    }
  };

  // --- Ata Management ---
  const handleOpenEditAtaDialog = (ata: Ata | null = null) => {
    setAtaToEdit(ata);
    setIsEditAtaOpen(true);
  };

  const handleEditAtaRequest = (ata: Ata) => {
    if (ata.isGenerated) {
        setLiveMeetingId(null);
        setAtaToCure(ata);
    } else {
        handleOpenEditAtaDialog(ata);
    }
  }

  const handleSaveAta = (ata: Ata) => {
    setAtas(prev => {
      const exists = prev.some(a => a.id === ata.id);
      if(exists) {
        return prev.map(a => a.id === ata.id ? ata : a);
      }
      return [ata, ...prev];
    });
  };

  const handleDeleteAta = (ataId: string) => {
    setAtas(prev => prev.filter(a => a.id !== ataId));
    toast({ title: 'Ata Excluída' });
  };

  // --- Member Management ---
  const handleOpenEditMemberDialog = (member: TeamMember | null = null) => {
    setMemberToEdit(member);
    setIsEditMemberOpen(true);
  };

  const handleSaveMember = (member: TeamMember) => {
    setAllTeamMembers(prev => {
      const exists = prev.some(m => m.id === member.id);
      if (exists) {
        return prev.map(m => m.id === member.id ? member : m);
      }
      return [...prev, member];
    });
    toast({
        title: memberToEdit ? 'Membro Atualizado' : 'Membro Adicionado',
        description: `As informações de "${member.name}" foram salvas.`,
    });
  };

  const handleStartLiveAnalysis = (meetingId: string) => {
    setAtaToCure(null);
    setResultToCure(null);
    setLiveMeetingId(meetingId);
  };

  const handleCurationReset = () => {
    if (liveMeetingId) {
      storageService.save(`draft-ata-${liveMeetingId}`, null);
    }
    setLiveMeetingId(null);
    setAtaToCure(null);
    setResultToCure(null);

    const storedTasks = storageService.get<Task[]>('tasks');
    if (storedTasks) setTasks(storedTasks);
  };

  // --- Dialog Handlers ---
  const handleEditTaskFromDialog = (task: Task) => {
    setTaskToView(null);
    handleOpenEditTaskDialog(task);
  };

  const handleDeleteTaskFromDialog = (task: Task) => {
    setTaskToView(null);
    setTaskToDelete(task);
  };
  
  const projectSummaries = React.useMemo(() => {
    const hoje = new Date();
    const allowedProjects = projectService.getProjectsByUser(currentUser.id, currentUser.role);

    return allowedProjects.map((project, index) => {
        const projectTasks = tasks.filter(t => t.project === project.id);
        const atrasos = projectTasks.filter(t => new Date(t.date) < hoje && t.status !== 'Concluído' && t.status !== 'Arquivado').length;
        const pendencias = projectTasks.filter(t => t.status !== 'Concluído' && t.status !== 'Arquivado').length;
        const concluidas = projectTasks.filter(t => t.status === 'Concluído' || t.status === 'Arquivado').length;
        const codigo = `OBR-${(index + 1).toString().padStart(3, '0')}`;

        return {
            id: project.id!,
            nome: project.projectName!,
            atrasos,
            pendencias,
            concluidas,
            codigo,
            client: (project as any).client || 'N/A',
        };
    });
  }, [tasks, currentUser.id, currentUser.role]);

  const filteredLogbookTasks = React.useMemo(() => {
    const hoje = new Date().setHours(0, 0, 0, 0);
    switch (logbookFilter) {
      case 'concluidas':
        return tasks.filter(t => t.status === 'Concluído' || t.status === 'Arquivado');
      case 'atrasadas':
        return tasks.filter(t => t.status !== 'Concluído' && t.status !== 'Arquivado' && new Date(t.date).setHours(0, 0, 0, 0) < hoje);
      case 'todas':
        return tasks;
      case 'pendentes':
      default:
        return tasks.filter(t => t.status !== 'Concluído' && t.status !== 'Arquivado');
    }
  }, [tasks, logbookFilter]);

  if (selectedProject) {
    return <>
        <PageHeader title="Logbook & Atas" navId="planning" />
        <ProjectDashboard 
            project={selectedProject}
            tasks={projectTasks}
            allAtas={atas}
            allTeamMembers={allTeamMembers}
            onBack={() => setSelectedProject(null)}
            onUpdateTaskStatus={handleUpdateTaskStatus}
            onDeleteTask={handleDeleteTask}
            onViewTask={setTaskToView}
            onUnarchiveTask={handleUnarchiveTask}
            onViewAta={setAtaToView}
            onEditAta={handleEditAtaRequest}
            onDeleteAta={handleDeleteAta}
            onEditMember={handleOpenEditMemberDialog}
            onAddTask={() => handleOpenEditTaskDialog()}
            currentUser={currentUser}
        />
        {/* Render dialogs */}
        <TaskDialog open={!!taskToView} onOpenChange={(open) => !open && setTaskToView(null)} task={taskToView} onEdit={handleEditTaskFromDialog} onDelete={handleDeleteTaskFromDialog} onUpdateTask={handleUpdateTask} onArchiveTask={handleArchiveTask} />
        <MinuteDetailsDialog open={!!ataToView} onOpenChange={(open) => !open && setAtaToView(null)} minute={ataToView} />
        <EditMinuteDialog open={isEditAtaOpen} onOpenChange={(open) => { if(!open) setAtaToEdit(null); setIsEditAtaOpen(open); }} minute={ataToEdit} onSave={handleSaveAta} />
        <EditTaskDialog open={isEditTaskOpen} onOpenChange={(open) => {if(!open) setTaskToEdit(null); setIsEditTaskOpen(open);}} task={taskToEdit} onSave={handleSaveTask} />
        <EditMemberDialog open={isEditMemberOpen} onOpenChange={setIsEditMemberOpen} member={memberToEdit} onSave={handleSaveMember} />
    </>;
  }

  return (
    <>
      <PageHeader title="Logbook & Atas" navId="planning">
        {ataToCure === null && liveMeetingId === null && resultToCure === null && (
          <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="relative rounded-full" onClick={() => setHasTaskNotification(false)}>
                {hasTaskNotification && (
                  <span className="absolute top-1 right-1 h-3 w-3 rounded-full bg-destructive border-2 border-background" />
                )}
                <Bell className="h-5 w-5" />
                <span className="sr-only">Ver notificações de tarefas</span>
              </Button>
              <Button variant="outline" onClick={() => setIsProcessVideoOpen(true)}>
                <Video className="mr-2" />
                Analisar Reunião (IA)
              </Button>
              <Button variant="outline" onClick={() => setIsWeeklyMeetingOpen(true)}>
                <NotebookPen className="mr-2" />
                Pauta Reunião Semanal
              </Button>
          </div>
        )}
      </PageHeader>
      
      {liveMeetingId || ataToCure || resultToCure ? (
        <CurationView 
          meetingId={liveMeetingId || undefined}
          ataToEdit={ataToCure || undefined}
          result={resultToCure || undefined}
          onSaveAta={handleSaveAta}
          onSaveTask={handleSaveTask}
          onReset={handleCurationReset}
        />
      ) : (
        <Tabs defaultValue="obras" className="flex-1 flex flex-col">
          <TabsList>
            <TabsTrigger value="obras">Visão por Obra</TabsTrigger>
            <TabsTrigger value="logbook">Logbook Geral</TabsTrigger>
          </TabsList>
          <TabsContent value="obras">
              <ProjectSelector projects={projectSummaries} onSelect={(projectId) => setSelectedProject(projectSummaries.find(p => p.id === projectId) || null)} />
          </TabsContent>
          <TabsContent value="logbook" className="flex-1 flex flex-col">
              <TaskFilters 
                currentFilter={logbookFilter} 
                setFilter={setLogbookFilter}
                onAddTask={() => handleOpenEditTaskDialog()}
              />
              <TasksTable
                data={filteredLogbookTasks}
                isUrgencyView={logbookFilter !== 'concluidas'}
                isArchivedView={logbookFilter === 'concluidas'}
                onUpdateTaskStatus={handleUpdateTaskStatus}
                onDeleteTask={handleDeleteTask}
                onViewTask={setTaskToView}
                onUnarchiveTask={handleUnarchiveTask}
              />
          </TabsContent>
        </Tabs>
      )}

      {taskToView && (
        <TaskDialog
            open={!!taskToView}
            onOpenChange={(open) => !open && setTaskToView(null)}
            task={taskToView}
            onEdit={handleEditTaskFromDialog}
            onDelete={handleDeleteTaskFromDialog}
            onUpdateTask={handleUpdateTask}
            onArchiveTask={handleArchiveTask}
        />
      )}

      {ataToView && (
        <MinuteDetailsDialog
            open={!!ataToView}
            onOpenChange={(open) => !open && setAtaToView(null)}
            minute={ataToView}
        />
      )}

      <EditTaskDialog
        open={isEditTaskOpen}
        onOpenChange={(open) => {
            if(!open) setTaskToEdit(null);
            setIsEditTaskOpen(open);
        }}
        task={taskToEdit}
        onSave={handleSaveTask}
      />

       <EditMinuteDialog
        open={isEditAtaOpen}
        onOpenChange={(open) => {
            if(!open) setAtaToEdit(null);
            setIsEditAtaOpen(open);
        }}
        minute={ataToEdit}
        onSave={handleSaveAta}
      />
      
      <ProcessVideoDialog
        open={isProcessVideoOpen}
        onOpenChange={setIsProcessVideoOpen}
        onAnalysisStart={handleStartLiveAnalysis}
      />

      <WeeklyMeetingAgenda 
        open={isWeeklyMeetingOpen}
        onOpenChange={setIsWeeklyMeetingOpen}
        tasks={tasks}
        onSaveAta={handleSaveAta}
        onSaveTasks={handleSaveTasksFromAgenda}
      />

      <AlertDialog open={!!taskToDelete} onOpenChange={(open) => !open && setTaskToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita e excluirá permanentemente a tarefa: "{taskToDelete?.subject}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                if (taskToDelete) {
                  handleDeleteTask(taskToDelete.id);
                  setTaskToDelete(null);
                }
              }}
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
