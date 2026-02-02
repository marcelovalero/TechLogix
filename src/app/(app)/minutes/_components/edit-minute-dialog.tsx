'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { Task, TaskStatus, TaskPriority, TeamMember } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { BookCopy, ChevronDown } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { disciplines, teamMembers } from '@/lib/data';

interface EditTaskDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  minute: Partial<Task> | null;
  onSave: (task: Task) => void;
}

const defaultTask: Omit<Task, 'id'> = {
  date: new Date().toISOString().split('T')[0],
  project: '',
  discipline: [],
  responsibles: [],
  status: 'Aberto',
  subject: '',
  priority: 'Medium',
  assignees: [],
  comments: [],
};

const disciplineOptions = disciplines.map(d => d.name).sort((a,b) => a.localeCompare(b));
const priorityOptions: TaskPriority[] = ['High', 'Medium', 'Low', 'None'];

export function EditMinuteDialog({ open, onOpenChange, minute: task, onSave }: EditTaskDialogProps) {
  const { toast } = useToast();
  const [formData, setFormData] = React.useState<Partial<Task>>(defaultTask);

  React.useEffect(() => {
    if (open) {
      if (task) {
        setFormData(task);
      } else {
        setFormData(defaultTask);
      }
    }
  }, [task, open]);

  const handleChange = (field: keyof Omit<Task, 'id'>, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };
  
  const handleMultiSelectChange = (field: 'discipline' | 'responsibles' | 'assignees', value: string, checked: boolean) => {
    setFormData(prev => {
        const currentValues = (prev[field] as string[] | TeamMember[]) || [];
        
        if (field === 'assignees') {
            const newAssignees = checked
                ? [...(currentValues as TeamMember[]), teamMembers.find(m => m.id === value)!]
                : (currentValues as TeamMember[]).filter((m) => m.id !== value);
            return { ...prev, [field]: newAssignees };
        } else {
            const newValues = checked
                ? [...currentValues, value]
                : currentValues.filter((v) => v !== value);
            return { ...prev, [field]: newValues };
        }
    });
  };

  const handleSave = () => {
    if (!formData.project || !formData.subject) {
      toast({
        variant: 'destructive',
        title: 'Campos obrigatórios',
        description: 'Por favor, preencha os campos de projeto e assunto.',
      });
      return;
    }

    const newTask: Task = {
      ...defaultTask,
      ...formData,
      id: formData.id || `TSK-AI-${Date.now().toString().slice(-4)}`,
    } as Task;

    onSave(newTask);
    toast({
      title: formData.id ? 'Tarefa Atualizada' : 'Tarefa Adicionada',
      description: `A tarefa no projeto "${newTask.project}" foi salva.`,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BookCopy className="w-6 h-6 text-primary" />
            {formData.id ? 'Editar Tarefa' : 'Adicionar Nova Tarefa'}
          </DialogTitle>
          <DialogDescription>Preencha os detalhes da tarefa.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {/* Project, Date */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
                <Label htmlFor="project">Projeto</Label>
                <Input id="project" value={formData.project || ''} onChange={(e) => handleChange('project', e.target.value)} placeholder="Nome do Projeto"/>
            </div>
            <div className="space-y-2">
                <Label htmlFor="date">Prazo</Label>
                <Input id="date" type="date" value={formData.date || ''} onChange={(e) => handleChange('date', e.target.value)} />
            </div>
          </div>
          {/* Subject */}
          <div className="space-y-2">
             <Label htmlFor="subject">Assunto (Título da Tarefa)</Label>
             <Input id="subject" value={formData.subject || ''} onChange={(e) => handleChange('subject', e.target.value)} placeholder="O que precisa ser feito?"/>
          </div>
          {/* Status, Priority */}
          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-2">
                <Label>Status</Label>
                <Select value={formData.status} onValueChange={(value: TaskStatus) => handleChange('status', value)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Aberto">Aberto</SelectItem>
                        <SelectItem value="Em Andamento">Em Andamento</SelectItem>
                        <SelectItem value="Pendente">Pendente</SelectItem>
                        <SelectItem value="Concluído">Concluído</SelectItem>
                        <SelectItem value="Cancelado">Cancelado</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="space-y-2">
                <Label>Prioridade</Label>
                <Select value={formData.priority} onValueChange={(value: TaskPriority) => handleChange('priority', value)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                        {priorityOptions.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
          </div>
          {/* Disciplines */}
           <div className="space-y-2">
            <Label>Disciplinas</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-between font-normal">
                  <span className='truncate pr-2'>
                    {formData.discipline && formData.discipline.length > 0
                      ? formData.discipline.join(', ')
                      : 'Selecionar disciplinas...'}
                  </span>
                  <ChevronDown className="h-4 w-4 opacity-50 flex-shrink-0" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                <ScrollArea className="h-60">
                  <div className="p-4 space-y-2">
                    {disciplineOptions.map((option) => (
                      <div key={option} className="flex items-center space-x-2">
                        <Checkbox id={`d-${option}`} checked={formData.discipline?.includes(option)} onCheckedChange={(c) => handleMultiSelectChange('discipline', option, !!c)}/>
                        <Label htmlFor={`d-${option}`} className="font-normal cursor-pointer w-full">{option}</Label>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </PopoverContent>
            </Popover>
          </div>
           {/* Assignees */}
           <div className="space-y-2">
            <Label>Designados</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-between font-normal">
                  <span className='truncate pr-2'>
                    {formData.assignees && formData.assignees.length > 0
                      ? formData.assignees.map(m => m.name).join(', ')
                      : 'Selecionar membros...'}
                  </span>
                  <ChevronDown className="h-4 w-4 opacity-50 flex-shrink-0" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                <ScrollArea className="h-60">
                  <div className="p-4 space-y-2">
                    {teamMembers.map((member) => (
                      <div key={member.id} className="flex items-center space-x-2">
                        <Checkbox id={`m-${member.id}`} checked={formData.assignees?.some(m => m.id === member.id)} onCheckedChange={(c) => handleMultiSelectChange('assignees', member.id, !!c)}/>
                        <Label htmlFor={`m-${member.id}`} className="font-normal cursor-pointer w-full">{member.name}</Label>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </PopoverContent>
            </Popover>
          </div>
          {/* Summary / Description */}
          <div className="space-y-2">
            <Label htmlFor="summary">Resumo (Descrição da Tarefa)</Label>
            <Textarea id="summary" value={formData.summary || ''} onChange={(e) => handleChange('summary', e.target.value)} placeholder="Descreva com mais detalhes o que precisa ser feito..."/>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">Cancelar</Button>
          </DialogClose>
          <Button type="button" onClick={handleSave}>Salvar Tarefa</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
