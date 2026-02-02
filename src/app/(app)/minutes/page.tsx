'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MinutesTable } from './_components/minutes-table';
import { atas as initialAtas, tasks as initialTasks } from '@/lib/data';
import type { Ata, AtaStatus, Task, TaskStatus } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { PlusCircle, Filter, List, KanbanSquare, ClipboardList } from 'lucide-react';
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
import { GenerateWeeklyMinuteDialog } from './_components/generate-weekly-minute-dialog';

export default function LogbookPage() {
  const { toast } = useToast();
  const [view, setView] = React.useState<'atas' | 'lista' | 'quadro'>('atas');

  // State for Atas (minutes)
  const [minutes, setMinutes] = React.useState<Ata[]>(initialAtas);
  const [filteredMinutes, setFilteredMinutes] = React.useState<Ata[]>(initialAtas);
  const [selectedMinute, setSelectedMinute] = React.useState<Ata | null>(null);
  const [minuteToEdit, setMinuteToEdit] = React.useState<Partial<Ata> | null>(null);
  const [isEditOpen, setIsEditOpen] = React.useState(false);
  const [statusFilter, setStatusFilter] = React.useState<AtaStatus | 'all'>('all');
  const [searchFilter, setSearchFilter] = React.useState('');
  
  // State for Tasks
  const [tasks, setTasks] = React.useState<Task[]>(initialTasks);
  
  // State for Dialogs
  const [isWeeklyMinuteDialogOpen, setIsWeeklyMinuteDialogOpen] = React.useState(false);

  // Filter logic for Atas
  React.useEffect(() => {
    if (view === 'atas') {
      let filtered = minutes;

      if (statusFilter !== 'all') {
        filtered = filtered.filter(m => m.status === statusFilter);
      }

      if (searchFilter) {
        filtered = filtered.filter(m => 
          m.subject.toLowerCase().includes(searchFilter.toLowerCase()) ||
          m.project.toLowerCase().includes(searchFilter.toLowerCase())
        );
      }
      
      setFilteredMinutes(filtered);
    }
  }, [statusFilter, searchFilter, minutes, view]);


  React.useEffect(() => {
    try {
      const storedMinutes = JSON.parse(localStorage.getItem('generatedMinutes') || '[]');
      const allMinutes = [...initialAtas];
      const storedIds = new Set(allMinutes.map(m => m.id));
      for (const stored of storedMinutes) {
        if (!storedIds.has(stored.id)) {
          allMinutes.push(stored);
          storedIds.add(stored.id);
        }
      }
      const sortedMinutes = allMinutes.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      setMinutes(sortedMinutes);
    } catch (e) {
      console.error("Failed to load minutes from localStorage", e);
      setMinutes(initialAtas);
    }
  }, []);

  const handleOpenEditDialog = (minute: Partial<Ata> | null = null) => {
    setMinuteToEdit(minute);
    setIsEditOpen(true);
  };
  
  const handleSaveMinute = (minute: Ata) => {
    setMinutes(prev => {
      const exists = prev.some(m => m.id === minute.id);
      if (exists) {
        return prev.map(m => m.id === minute.id ? minute : m);
      }
      return [minute, ...prev].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    });
  }

  const handleDeleteMinute = (minuteId: string) => {
    setMinutes(prev => prev.filter(m => m.id !== minuteId));
    toast({
        title: 'Ata Excluída',
        description: 'O registro foi removido do logbook.'
    })
  }

  // --- Task Management Functions ---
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
            <Button variant="outline" size="sm" onClick={() => setIsWeeklyMinuteDialogOpen(true)}>
              <ClipboardList className="mr-2" />
              Ata de Reunião Semanal
            </Button>
            <Button onClick={() => handleOpenEditDialog()}>
                <PlusCircle className="mr-2" />
                Nova Ata
            </Button>
        </div>
      </PageHeader>
      
      {view === 'atas' && (
        <Card>
          <CardHeader>
            <CardTitle>Registros do Logbook</CardTitle>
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
                            <SelectItem value="Aberto">Aberto</SelectItem>
                            <SelectItem value="Em Andamento">Em Andamento</SelectItem>
                            <SelectItem value="Pendente">Pendente</SelectItem>
                            <SelectItem value="Concluído">Concluído</SelectItem>
                            <SelectItem value="Cancelado">Cancelado</SelectItem>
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
              onEdit={handleOpenEditDialog}
              onDelete={handleDeleteMinute}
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
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        minute={minuteToEdit}
        onSave={handleSaveMinute}
      />

      <GenerateWeeklyMinuteDialog 
        open={isWeeklyMinuteDialogOpen}
        onOpenChange={setIsWeeklyMinuteDialogOpen}
        tasks={tasks}
        onSave={handleSaveMinute}
      />
    </>
  );
}
