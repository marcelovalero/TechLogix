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
import type { Ata, AtaStatus } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { BookCopy, ChevronDown } from 'lucide-react';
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

const defaultMinute: Omit<Ata, 'id'> = {
  date: new Date().toISOString().split('T')[0],
  project: '',
  discipline: [],
  responsibles: [],
  status: 'Informativo',
  subject: '',
};

const disciplineOptions = disciplines.map(d => d.name).sort((a,b) => a.localeCompare(b));

export function EditMinuteDialog({ open, onOpenChange, minute, onSave }: EditMinuteDialogProps) {
  const { toast } = useToast();
  const [formData, setFormData] = React.useState<Partial<Ata>>(defaultMinute);

  React.useEffect(() => {
    if (open) {
      if (minute) {
        setFormData(minute);
      } else {
        setFormData(defaultMinute);
      }
    }
  }, [minute, open]);

  const handleChange = (field: keyof Omit<Ata, 'id'>, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };
  
  const handleMultiSelectChange = (field: 'discipline' | 'responsibles', value: string, checked: boolean) => {
    setFormData(prev => {
        const currentValues = (prev[field] as string[]) || [];
        const newValues = checked
            ? [...currentValues, value]
            : currentValues.filter((v) => v !== value);
        return { ...prev, [field]: newValues };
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

    const newMinute: Ata = {
      ...defaultMinute,
      ...formData,
      id: formData.id || `ATA-MANUAL-${Date.now().toString().slice(-6)}`,
    } as Ata;

    onSave(newMinute);
    toast({
      title: formData.id ? 'Ata Atualizada' : 'Ata Adicionada',
      description: `A ata no projeto "${newMinute.project}" foi salva.`,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BookCopy className="w-6 h-6 text-primary" />
            {formData.id ? 'Editar Ata' : 'Adicionar Nova Ata'}
          </DialogTitle>
          <DialogDescription>Preencha os detalhes da ata.</DialogDescription>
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
             <Input id="subject" value={formData.subject || ''} onChange={(e) => handleChange('subject', e.target.value)} placeholder="Do que se trata a ata?"/>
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
                        <Checkbox id={`d-${option}`} checked={formData.discipline?.includes(option)} onCheckedChange={(c) => handleMultiSelectChange('discipline', option, !!c)}/>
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
            <Textarea id="summary" value={formData.summary || ''} onChange={(e) => handleChange('summary', e.target.value)} placeholder="Descreva o conteúdo da ata..."/>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">Cancelar</Button>
          </DialogClose>
          <Button type="button" onClick={handleSave}>Salvar Ata</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
