'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MinutesTable } from './_components/minutes-table';
import { atas as initialAtas, tasks as initialTasks } from '@/lib/data';
import type { Ata, AtaStatus, Task, TaskStatus } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { PlusCircle, Filter, List, KanbanSquare, NotebookPen } from 'lucide-react';
import { MinuteDetailsDialog } from './_components/minute-details-dialog';
import { EditMinuteDialog } from './_components/edit-minute-dialog';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Label } from '@/components/ui/label';
import { KanbanBoard } from './_components/kanban-board';
import { TasksTable } from './_components/tasks-table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { WeeklyMeetingAgenda } from './_components/weekly-meeting-agenda';
import { EditTaskDialog } from './_components/edit-task-dialog';

export default function LogbookPage() {
  const { toast } = useToast();
  const [view, setView] = React.useState<'atas' | 'lista' | 'quadro'>('atas');

  // State for Atas (minutes)
  const [minutes, setMinutes] = React.useState<Ata[]>(initialAtas);
  const [selectedMinute, setSelectedMinute] = React.useState<Ata | null>(null);
  const [minuteToEdit, setMinuteToEdit] = React.useState<Partial<Ata> | null>(null);
  const [isEditAtaOpen, setIsEditAtaOpen] = React.useState(false);
  const [statusFilter, setStatusFilter] = React.useState<AtaStatus | 'all'>('all');
  const [searchFilter, setSearchFilter] = React.useState('');
  
  // State for Tasks
  const [tasks, setTasks] = React.useState<Task[]>(initialTasks);
  const [isEditTaskOpen, setIsEditTaskOpen] = React.useState(false);

  // State for Dialogs
  const [isWeeklyMeetingOpen, setIsWeeklyMeetingOpen] = React.useState(false);

  // Load state from localStorage on initial render
  React.useEffect(() => {
    try {
      const storedMinutes = localStorage.getItem('minutesData');
      if (storedMinutes) {
        setMinutes(JSON.parse(storedMinutes));
      }
      const storedTasks = localStorage.getItem('tasksData');
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      }
    } catch (e) {
      console.error("Failed to load data from localStorage", e);
    }
  }, []);

  // Save state to localStorage whenever it changes
  React.useEffect(() => {
    try {
      localStorage.setItem('minutesData', JSON.stringify(minutes));
    } catch (e) {
      console.error("Failed to save minutes to localStorage", e);
    }
  }, [minutes]);

  React.useEffect(() => {
    try {
      localStorage.setItem('tasksData', JSON.stringify(tasks));
    } catch (e) {
      console.error("Failed to save tasks to localStorage", e);
    }
  }, [tasks]);


  // Memoized filter logic for Atas to prevent performance issues
  const filteredMinutes = React.useMemo(() => {
    let filtered = minutes;

    if (statusFilter !== 'all') {
      filtered = filtered.filter(m => m.status === statusFilter);
    }

    if (searchFilter) {
      const lowercasedFilter = searchFilter.toLowerCase();
      filtered = filtered.filter(m => 
        m.subject.toLowerCase().includes(lowercasedFilter) ||
        m.project.toLowerCase().includes(lowercasedFilter)
      );
    }
    
    return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [statusFilter, searchFilter, minutes]);

  const handleOpenEditAtaDialog = (minute: Partial<Ata> | null = null) => {
    setMinuteToEdit(minute);
    setIsEditAtaOpen(true);
  };
  
  const handleSaveAta = (ata: Ata) => {
    setMinutes(prev => {
      const exists = prev.some(m => m.id === ata.id);
      if (exists) {
        return prev.map(m => m.id === ata.id ? ata : m);
      }
      return [ata, ...prev];
    });
  }

  const handleDeleteAta = (minuteId: string) => {
    setMinutes(prev => prev.filter(m => m.id !== minuteId));
    toast({
        title: 'Ata Excluída',
        description: 'O registro foi removido do logbook.'
    })
  }

  // --- Task Management Functions ---
  const handleSaveTask = (task: Task) => {
      setTasks(prev => [task, ...prev]);
  };
  
  const handleSaveTasksFromAgenda = (newTasks: Task[]) => {
    setTasks(prev => [...newTasks, ...prev]);
  };
  
  const handleUpdateTaskStatus = (taskId: string, status: TaskStatus) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status } : t));
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };


  return (
    <>
      <PageHeader title="Logbook" navId="minutes">
        <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setView('atas')} data-active={view === 'atas'}>
                <List className="mr-2" />
                <span>Atas</span>
            </Button>
            <Button variant="outline" size="sm" onClick={() => setView('lista')} data-active={view === 'lista'}>
                <List className="mr-2" />
                <span>Lista de Tarefas</span>
            </Button>
            <Button variant="outline" size="sm" onClick={() => setView('quadro')} data-active={view === 'quadro'}>
                <KanbanSquare className="mr-2" />
                <span>Quadro de Tarefas</span>
            </Button>
            <Button variant="outline" size="sm" onClick={() => setIsWeeklyMeetingOpen(true)}>
              <NotebookPen className="mr-2" />
              Pauta Reunião Semanal
            </Button>
             <Button variant="outline" size="sm" onClick={() => setIsEditTaskOpen(true)}>
              <PlusCircle className="mr-2" />
              Nova Tarefa
            </Button>
            <Button onClick={() => handleOpenEditAtaDialog()}>
                <PlusCircle className="mr-2" />
                Nova Ata
            </Button>
        </div>
      </PageHeader>
      
      {view === 'atas' && (
        <Card>
          <CardHeader>
            <CardTitle>Lista de Atas</CardTitle>
            <CardDescription>
              Aqui estão todos os pontos discutidos e registrados nas atas de reunião e no logbook.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 mb-4">
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" />
                    Filtrar Registros
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-96">
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <h4 className="font-medium leading-none">Filtros</h4>
                      <p className="text-sm text-muted-foreground">
                        Refine sua busca por projeto, assunto ou status.
                      </p>
                    </div>
                    <div className="grid gap-2">
                      <div className="grid grid-cols-3 items-center gap-4">
                        <Label htmlFor="status">Status</Label>
                        <Select value={statusFilter} onValueChange={(value: AtaStatus | 'all') => setStatusFilter(value)}>
                          <SelectTrigger className="col-span-2">
                            <SelectValue placeholder="Filtrar por status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Todos os Status</SelectItem>
                            <SelectItem value="Informativo">Informativo</SelectItem>
                            <SelectItem value="Concluído">Concluído</SelectItem>
                            <SelectItem value="Pendente">Pendente</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid grid-cols-3 items-center gap-4">
                        <Label htmlFor="search">Busca</Label>
                        <Input
                          id="search"
                          placeholder="Filtrar por projeto ou assunto..."
                          value={searchFilter}
                          onChange={(e) => setSearchFilter(e.target.value)}
                          className="col-span-2"
                        />
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
            <MinutesTable 
              data={filteredMinutes} 
              onView={setSelectedMinute}
              onEdit={handleOpenEditAtaDialog}
              onDelete={handleDeleteAta}
            />
          </CardContent>
        </Card>
      )}

      {view === 'lista' && (
        <TasksTable 
          data={tasks} 
          onUpdateTaskStatus={handleUpdateTaskStatus} 
          onDeleteTask={handleDeleteTask} 
        />
      )}
      
      {view === 'quadro' && (
        <ScrollArea className="flex-1 -m-4">
            <div className="p-4">
                <KanbanBoard tasks={tasks} onTaskMove={handleUpdateTaskStatus} />
            </div>
        </ScrollArea>
      )}


      <MinuteDetailsDialog 
        open={!!selectedMinute} 
        onOpenChange={(open) => !open && setSelectedMinute(null)}
        minute={selectedMinute}
      />
      
      <EditMinuteDialog
        open={isEditAtaOpen}
        onOpenChange={setIsEditAtaOpen}
        minute={minuteToEdit}
        onSave={handleSaveAta}
      />

      <EditTaskDialog
        open={isEditTaskOpen}
        onOpenChange={setIsEditTaskOpen}
        onSave={handleSaveTask}
      />

      <WeeklyMeetingAgenda 
        open={isWeeklyMeetingOpen}
        onOpenChange={setIsWeeklyMeetingOpen}
        tasks={tasks}
        onSaveAta={handleSaveAta}
        onSaveTasks={handleSaveTasksFromAgenda}
      />
    </>
  );
}
