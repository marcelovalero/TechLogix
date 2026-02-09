'use client';

import * as React from 'react';
import Image from 'next/image';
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
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import type { Task, TaskPriority, TeamMember, Assignee } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, ChevronDown, Upload, X, Tag, CalendarIcon, User2, AlertCircle, Paperclip } from 'lucide-react';
import { disciplines, teamMembers } from '@/lib/data';
import { ImageUploader } from '@/components/ui/image-uploader';

interface EditTaskDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task?: Task | null;
  onSave: (task: Task) => void;
}

const defaultTask: Omit<Task, 'id' | 'status' | 'comments' | 'origin'> = {
  date: new Date().toISOString().split('T')[0],
  project: '',
  discipline: [],
  subject: '',
  responsibles: [],
  summary: '',
  priority: 'None',
  assignees: [],
  attachments: [],
};

const disciplineOptions = disciplines.map(d => d.name).sort((a,b) => a.localeCompare(b));
const teamMemberOptions = teamMembers;

export function EditTaskDialog({ open, onOpenChange, task, onSave }: EditTaskDialogProps) {
  const { toast } = useToast();
  const [formData, setFormData] = React.useState<Partial<Omit<Task, 'id' | 'status' | 'comments'>>>(defaultTask);
  
  React.useEffect(() => {
    if (open) {
      if (task) {
        setFormData(task);
      } else {
        setFormData(defaultTask);
      }
    }
  }, [task, open]);

  const handleChange = (field: keyof typeof formData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };
  
  const handleImagesChange = (images: string[]) => {
    setFormData(prev => ({...prev, attachments: images}));
  };

  const handleMultiSelectChange = (field: 'discipline' | 'responsibles', value: string) => {
    setFormData(prev => {
        const currentValues = (prev[field] as string[]) || [];
        const newValues = currentValues.includes(value)
            ? currentValues.filter((v) => v !== value)
            : [...currentValues, value];
        return { ...prev, [field]: newValues };
    });
  };

  const handleAssigneeChange = (member: TeamMember) => {
    setFormData(prev => {
        const currentAssignees = prev.assignees || [];
        const isAssigned = currentAssignees.some(a => a.member.id === member.id);
        const newAssignees = isAssigned
            ? currentAssignees.filter(a => a.member.id !== member.id)
            : [...currentAssignees, { member, status: 'Pendente' }];
        return { ...prev, assignees: newAssignees };
    });
  };

  const handleSave = () => {
    if (!formData.subject || !formData.project || !formData.date) {
      toast({
        variant: 'destructive',
        title: 'Campos obrigatórios',
        description: 'Preencha "Descrição", "Projeto" e "Prazo" para continuar.',
      });
      return;
    }

    const newTask: Task = {
      id: task?.id || `TSK-${Date.now()}`,
      status: task?.status || 'Aberto',
      comments: task?.comments || [],
      ...defaultTask,
      ...formData,
      origin: task?.origin || 'manual',
    } as Task;

    onSave(newTask);
    toast({
        title: task ? 'Tarefa Atualizada' : 'Tarefa Adicionada',
        description: `A tarefa foi salva com sucesso.`,
    });
    onOpenChange(false);
  };

  const isEditing = !!task;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <PlusCircle className="w-6 h-6 text-primary" />
            {isEditing ? 'Editar Tarefa' : 'Registrar Tarefa Manual'}
          </DialogTitle>
          <DialogDescription>
            {isEditing ? 'Edite os detalhes da tarefa abaixo.' : 'Adicione pendências operacionais detectadas no canteiro de obras.'}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4 max-h-[60vh] overflow-y-auto pr-4">
          
          <div className="space-y-2">
            <Label htmlFor="subject" className="text-xs uppercase font-bold text-muted-foreground tracking-widest">Descrição Técnica da Tarefa</Label>
            <Textarea id="subject" value={formData.subject || ''} onChange={(e) => handleChange('subject', e.target.value)} placeholder="Descreva o que precisa ser feito..." className="min-h-[100px]" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="project" className="text-xs uppercase font-bold text-muted-foreground tracking-widest">Projeto</Label>
              <Input id="project" value={formData.project || ''} onChange={(e) => handleChange('project', e.target.value)} placeholder="Nome do Projeto" className="h-11"/>
            </div>
            <div className="space-y-2">
                <Label htmlFor="date" className="text-xs uppercase font-bold text-muted-foreground tracking-widest flex items-center gap-2"><CalendarIcon size={14}/>Prazo Final</Label>
                <Input id="date" type="date" value={formData.date || ''} onChange={(e) => handleChange('date', e.target.value)} className="h-11" />
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-xs uppercase font-bold text-muted-foreground tracking-widest flex items-center gap-2"><Tag size={14}/>Disciplinas</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-between font-normal h-11">
                    <span className='truncate pr-2'>
                      {formData.discipline && formData.discipline.length > 0
                        ? formData.discipline.join(', ')
                        : 'Selecionar...'}
                    </span>
                    <ChevronDown className="h-4 w-4 opacity-50 flex-shrink-0" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                  <ScrollArea className="h-60"><div className="p-4 space-y-2">
                    {disciplineOptions.map((option) => (
                      <div key={option} className="flex items-center space-x-2">
                        <Checkbox id={`d-${option}`} checked={formData.discipline?.includes(option)} onCheckedChange={() => handleMultiSelectChange('discipline', option)}/>
                        <Label htmlFor={`d-${option}`} className="font-normal cursor-pointer w-full">{option}</Label>
                      </div>
                    ))}
                  </div></ScrollArea>
                </PopoverContent>
              </Popover>
            </div>
             <div className="space-y-2">
              <Label className="text-xs uppercase font-bold text-muted-foreground tracking-widest flex items-center gap-2"><AlertCircle size={14}/>Prioridade</Label>
              <Select value={formData.priority} onValueChange={(value: TaskPriority) => handleChange('priority', value)}>
                  <SelectTrigger className="h-11"><SelectValue /></SelectTrigger>
                  <SelectContent>
                      <SelectItem value="High">Alta</SelectItem>
                      <SelectItem value="Medium">Média</SelectItem>
                      <SelectItem value="Low">Baixa</SelectItem>
                      <SelectItem value="None">Nenhuma</SelectItem>
                  </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-xs uppercase font-bold text-muted-foreground tracking-widest flex items-center gap-2"><User2 size={14}/>Designados (Quem executa)</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-between font-normal h-11">
                      <span className='truncate pr-2'>
                        {formData.assignees && formData.assignees.length > 0
                          ? formData.assignees.map(a => a.member.name).join(', ')
                          : 'Selecionar...'}
                      </span>
                      <ChevronDown className="h-4 w-4 opacity-50 flex-shrink-0" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                    <ScrollArea className="h-60"><div className="p-4 space-y-2">
                      {teamMemberOptions.map((member) => (
                        <div key={member.id} className="flex items-center space-x-2">
                          <Checkbox id={`a-${member.id}`} checked={formData.assignees?.some(a => a.member.id === member.id)} onCheckedChange={() => handleAssigneeChange(member)}/>
                          <Label htmlFor={`a-${member.id}`} className="font-normal cursor-pointer w-full">{member.name}</Label>
                        </div>
                      ))}
                    </div></ScrollArea>
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <Label className="text-xs uppercase font-bold text-muted-foreground tracking-widest flex items-center gap-2"><User2 size={14}/>Responsáveis (Quem responde)</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-between font-normal h-11">
                      <span className='truncate pr-2'>
                        {formData.responsibles && formData.responsibles.length > 0
                          ? formData.responsibles.join(', ')
                          : 'Selecionar...'}
                      </span>
                      <ChevronDown className="h-4 w-4 opacity-50 flex-shrink-0" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                    <ScrollArea className="h-60"><div className="p-4 space-y-2">
                      {teamMemberOptions.map((member) => (
                        <div key={member.id} className="flex items-center space-x-2">
                          <Checkbox id={`r-${member.id}`} checked={formData.responsibles?.includes(member.name)} onCheckedChange={() => handleMultiSelectChange('responsibles', member.name)}/>
                          <Label htmlFor={`r-${member.id}`} className="font-normal cursor-pointer w-full">{member.name}</Label>
                        </div>
                      ))}
                    </div></ScrollArea>
                  </PopoverContent>
                </Popover>
              </div>
          </div>
           <div className="space-y-2">
            <Label className="text-xs uppercase font-bold text-muted-foreground tracking-widest flex items-center gap-2"><Paperclip size={14}/>Anexos</Label>
            <ImageUploader onImagesChange={handleImagesChange} initialImages={formData.attachments || []} />
          </div>
        </div>
        <DialogFooter className="border-t pt-4">
          <DialogClose asChild>
            <Button type="button" variant="ghost">
              Cancelar
            </Button>
          </DialogClose>
          <Button type="button" onClick={handleSave} className="h-11 px-8 rounded-lg font-bold">Salvar no Logbook</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
