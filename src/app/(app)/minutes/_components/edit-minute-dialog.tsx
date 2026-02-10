'use client';

import { useState, useEffect } from 'react';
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
import type { Ata, AtaStatus } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { BookCopy, ChevronDown, PlusCircle, Trash2 } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { disciplines } from '@/lib/data';

interface EditMinuteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  minute: Partial<Ata> | null;
  onSave: (minute: Ata) => void;
}

const defaultMinute: Omit<Ata, 'id' | 'subject' | 'hasStrategicAnalysis' | 'contentStrategic'> = {
  date: new Date().toISOString().split('T')[0],
  project: '',
  discipline: [],
  responsibles: [],
  status: 'Informativo',
  contentOfficial: '',
};

const disciplineOptions = disciplines.map(d => d.name).sort((a,b) => a.localeCompare(b));

export function EditMinuteDialog({ open, onOpenChange, minute, onSave }: EditMinuteDialogProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState<Partial<Omit<Ata, 'subject'>>>({});
  const [subjects, setSubjects] = useState<string[]>(['']);

  useEffect(() => {
    if (open) {
      if (minute) { // Editing mode
        setFormData(minute);
        setSubjects(minute.subject ? [minute.subject] : ['']);
      } else { // Creating mode
        setFormData(defaultMinute);
        setSubjects(['']);
      }
    }
  }, [minute, open]);

  const handleChange = (field: keyof Omit<Ata, 'id' | 'subject' | 'hasStrategicAnalysis' | 'contentStrategic'>, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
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
  
  const handleSubjectChange = (index: number, value: string) => {
    const newSubjects = [...subjects];
    newSubjects[index] = value;
    setSubjects(newSubjects);
  };

  const addSubjectInput = () => {
      setSubjects([...subjects, '']);
  };

  const removeSubjectInput = (index: number) => {
      if (subjects.length > 1) {
          const newSubjects = subjects.filter((_, i) => i !== index);
          setSubjects(newSubjects);
      }
  };

  const handleSave = () => {
    if (!formData.project) {
      toast({
        variant: 'destructive',
        title: 'Campo obrigatório',
        description: 'Por favor, preencha o campo de projeto.',
      });
      return;
    }
    
    const validSubjects = subjects.filter(s => s.trim() !== '');

    if (validSubjects.length === 0) {
        toast({
            variant: 'destructive',
            title: 'Nenhuma ata preenchida',
            description: 'Por favor, adicione pelo menos um assunto para a ata.',
        });
        return;
    }

    if (minute) { // Editing existing minute
         const updatedMinute: Ata = {
            ...defaultMinute,
            ...formData,
            id: minute.id!,
            subject: validSubjects[0], // Only one subject when editing
            hasStrategicAnalysis: minute.hasStrategicAnalysis || false,
        } as Ata;
        onSave(updatedMinute);
        toast({
            title: 'Ata Atualizada',
            description: `A ata no projeto "${updatedMinute.project}" foi salva.`,
        });
    } else { // Creating new minutes
        validSubjects.forEach((subject, index) => {
            const newMinute: Ata = {
                ...defaultMinute,
                ...formData,
                id: `ATA-MANUAL-${Date.now().toString().slice(-6)}-${index}`,
                subject: subject,
                hasStrategicAnalysis: false,
            } as Ata;
            onSave(newMinute);
        });
        toast({
            title: 'Atas Adicionadas',
            description: `${validSubjects.length} ata(s) foram salvas com sucesso.`,
        });
    }

    onOpenChange(false);
  };

  const isEditing = !!minute;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BookCopy className="w-6 h-6 text-primary" />
            {isEditing ? 'Editar Ata' : 'Adicionar Novas Atas'}
          </DialogTitle>
          <DialogDescription>Preencha os detalhes da(s) ata(s).</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {/* Project, Date */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
                <Label htmlFor="project">Projeto</Label>
                <Input id="project" value={formData.project || ''} onChange={(e) => handleChange('project', e.target.value)} placeholder="Nome do Projeto"/>
            </div>
            <div className="space-y-2">
                <Label htmlFor="date">Data</Label>
                <Input id="date" type="date" value={formData.date || ''} onChange={(e) => handleChange('date', e.target.value)} />
            </div>
          </div>
          {/* Subject */}
           <div className="space-y-2">
                <Label htmlFor="subject">Assunto (Título da Ata)</Label>
                {isEditing ? (
                     <Input id="subject" value={subjects[0] || ''} onChange={(e) => handleSubjectChange(0, e.target.value)} placeholder="Do que se trata a ata?"/>
                ) : (
                    <div className="space-y-3">
                        {subjects.map((subject, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <Input value={subject} onChange={(e) => handleSubjectChange(index, e.target.value)} placeholder={`Assunto da ata #${index + 1}`}/>
                                {subjects.length > 1 && (
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => removeSubjectInput(index)}>
                                        <Trash2 className="w-4 h-4 text-destructive"/>
                                    </Button>
                                )}
                            </div>
                        ))}
                        <Button variant="outline" size="sm" onClick={addSubjectInput}>
                            <PlusCircle className="mr-2 h-4 w-4"/> Adicionar outra ata
                        </Button>
                    </div>
                )}
            </div>
          {/* Status */}
          <div className="space-y-2">
            <Label>Status</Label>
            <Select value={formData.status} onValueChange={(value: AtaStatus) => handleChange('status', value)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                    <SelectItem value="Informativo">Informativo</SelectItem>
                    <SelectItem value="Concluído">Concluído</SelectItem>
                    <SelectItem value="Pendente">Pendente</SelectItem>
                </SelectContent>
            </Select>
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
                        <Checkbox id={`d-${option}`} checked={formData.discipline?.includes(option)} onCheckedChange={() => handleMultiSelectChange('discipline', option)}/>
                        <Label htmlFor={`d-${option}`} className="font-normal cursor-pointer w-full">{option}</Label>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </PopoverContent>
            </Popover>
          </div>
          {/* Summary / Description */}
          <div className="space-y-2">
            <Label htmlFor="summary">Resumo (Conteúdo da Ata)</Label>
            <Textarea id="summary" value={formData.contentOfficial || ''} onChange={(e) => handleChange('contentOfficial', e.target.value)} placeholder="Descreva o conteúdo da ata..."/>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">Cancelar</Button>
          </DialogClose>
          <Button type="button" onClick={handleSave}>Salvar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
