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
import type { Task, TaskPriority, TeamMember, Assignee, Comment } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, ChevronDown, Upload, X, Tag, CalendarIcon, User2, AlertCircle, Paperclip, Ruler, ChevronsUpDown } from 'lucide-react';
import { disciplines, teamMembers } from '@/lib/data';
import { ImageUploader } from '@/components/ui/image-uploader';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible';
import { RefinementModal } from './refinement-modal';

interface EditTaskDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task?: Task | null;
  onSave: (task: Task) => void;
  allTasks: Task[];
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
const currentUser: TeamMember = teamMembers.find(m => m.id === 'TM02') ?? teamMembers[0];

export function EditTaskDialog({ open, onOpenChange, task, onSave, allTasks }: EditTaskDialogProps) {
  const { toast } = useToast();
  const [formData, setFormData] = React.useState<Partial<Omit<Task, 'id' | 'status' | 'comments'>>>(defaultTask);
  const [isRefinementModalOpen, setIsRefinementModalOpen] = React.useState(false);
  const [rawDataForRefinement, setRawDataForRefinement] = React.useState<{ text: string; project: string } | null>(null);
  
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
  
  const handleTechSpecChange = (
    field: keyof NonNullable<Task['technicalSpecs']>,
    value: string | boolean | number
  ) => {
    setFormData(prev => {
        const currentSpecs = prev.technicalSpecs || {
            plannedQuantity: 0,
            measuredQuantity: 0,
            unit: 'un',
            isVerified: false,
        };
        
        let processedValue = value;
        if(field === 'plannedQuantity' || field === 'measuredQuantity') {
            processedValue = parseFloat(value as string) || 0;
        }

        const newSpecs = { ...currentSpecs, [field]: processedValue };
        
        const { technicalSpecs, ...rest } = prev;
        if (newSpecs.plannedQuantity === 0 && newSpecs.measuredQuantity === 0 && newSpecs.unit === 'un') {
             return rest;
        }
        
        return { ...prev, technicalSpecs: newSpecs };
    });
  };

  const isEditing = !!task;

  const saveTask = (refinedData?: { subject?: string; priority?: TaskPriority; summary?: string }) => {
    const finalFormData = { ...formData, ...refinedData };
    
    const newTask: Task = {
      id: task?.id || `TSK-${Date.now()}`,
      status: task?.status || 'Aberto',
      comments: task?.comments || [],
      ...defaultTask,
      ...finalFormData,
      origin: task?.origin || 'manual',
    } as Task;

    onSave(newTask);
    toast({
        title: task ? 'Tarefa Atualizada' : 'Tarefa Adicionada',
        description: `A tarefa foi salva com sucesso.`,
    });
    onOpenChange(false);
  }

  const handleSave = () => {
    if (!formData.subject || !formData.project || !formData.date) {
      toast({
        variant: 'destructive',
        title: 'Campos obrigatórios',
        description: 'Preencha "Descrição", "Projeto" e "Prazo" para continuar.',
      });
      return;
    }

    if (!isEditing && formData.subject && formData.subject.length > 20) {
      setRawDataForRefinement({ text: formData.subject, project: formData.project });
      setIsRefinementModalOpen(true);
    } else {
      saveTask();
    }
  };

  const handleRefinementFinalize = (decision: 'CREATE_NEW' | 'UPDATE_SIMILAR' | 'CANCEL', data: { refinedText?: string; detectedSeverity?: TaskPriority; taskIdToUpdate?: string; }) => {
    setIsRefinementModalOpen(false);
    setRawDataForRefinement(null);

    if (decision === 'CANCEL') return;
    
    if (decision === 'CREATE_NEW') {
        saveTask({ subject: data.refinedText || rawDataForRefinement?.text, priority: data.detectedSeverity, summary: data.refinedText });
    } else if (decision === 'UPDATE_SIMILAR' && data.taskIdToUpdate) {
        const taskToUpdate = allTasks.find(t => t.id === data.taskIdToUpdate);
        if (taskToUpdate) {
            const newComment: Comment = {
                id: `CM-ATA-${Date.now()}`,
                author: currentUser, // Mock current user
                date: new Date().toISOString(),
                text: `[ADENDO ASSISTIDO PELA IA]\n---\n**Texto Original do Apontamento Mesclado:**\n"${rawDataForRefinement?.text}"\n\n**Texto Refinado pela IA:**\n${data.refinedText}`
            };
            const updatedTask = {
                ...taskToUpdate,
                comments: [...(taskToUpdate.comments || []), newComment],
            };
            onSave(updatedTask);
            toast({
                title: 'Tarefa Mesclada com Sucesso!',
                description: `As novas informações foram adicionadas como um comentário na tarefa #${data.taskIdToUpdate.substring(0,6)}...`,
            });
            onOpenChange(false);
        }
    }
  };


  return (
    <>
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
          
           <Collapsible>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="w-full justify-start gap-2 p-2 text-muted-foreground hover:text-foreground">
                <Ruler size={16}/>
                Adicionar Medição Técnica (Opcional)
                <ChevronsUpDown className="h-4 w-4 ml-auto" />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="p-4 border rounded-md mt-2 space-y-4 bg-secondary/30">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Quantidade Planejada</Label>
                        <Input type="number" value={formData.technicalSpecs?.plannedQuantity || ''} onChange={e => handleTechSpecChange('plannedQuantity', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label>Unidade</Label>
                        <Select value={formData.technicalSpecs?.unit || 'un'} onValueChange={(val: 'm²' | 'm³' | 'kg' | 'un' | 'm') => handleTechSpecChange('unit', val)}>
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="m²">m²</SelectItem>
                                <SelectItem value="m³">m³</SelectItem>
                                <SelectItem value="kg">kg</SelectItem>
                                <SelectItem value="un">un</SelectItem>
                                <SelectItem value="m">m</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="space-y-2">
                    <Label>Quantidade Medida</Label>
                    <Input type="number" value={formData.technicalSpecs?.measuredQuantity || ''} onChange={e => handleTechSpecChange('measuredQuantity', e.target.value)} />
                </div>
                <div className="flex items-center space-x-2">
                    <Checkbox id="isVerified" checked={formData.technicalSpecs?.isVerified || false} onCheckedChange={checked => handleTechSpecChange('isVerified', !!checked)} />
                    <Label htmlFor="isVerified">Medição verificada por engenheiro</Label>
                </div>
            </CollapsibleContent>
           </Collapsible>
          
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
    {isRefinementModalOpen && rawDataForRefinement && (
        <RefinementModal
          rawText={rawDataForRefinement.text}
          projectId={rawDataForRefinement.project}
          existingTasks={allTasks}
          onFinalize={handleRefinementFinalize}
          onMerge={(originalTask, newData) => {
             handleRefinementFinalize('UPDATE_SIMILAR', { taskIdToUpdate: originalTask.id, refinedText: newData.refinedText });
          }}
        />
      )}
    </>
  );
}
