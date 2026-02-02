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
import type { LogEntry } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { BookCopy } from 'lucide-react';

interface EditLogEntryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  entry: LogEntry | null;
  onSave: (entry: LogEntry) => void;
}

const defaultEntry: Omit<LogEntry, 'id'> = {
  date: new Date().toISOString().split('T')[0],
  project: '',
  discipline: 'Engineering',
  responsible: '',
  type: 'Action',
  status: 'Open',
  observations: '',
};

export function EditLogEntryDialog({ open, onOpenChange, entry, onSave }: EditLogEntryDialogProps) {
  const { toast } = useToast();
  const [formData, setFormData] = React.useState<Omit<LogEntry, 'id'>>(defaultEntry);

  React.useEffect(() => {
    if (open) {
        if (entry) {
            setFormData(entry);
        } else {
            setFormData(defaultEntry);
        }
    }
  }, [entry, open]);

  const handleChange = (field: keyof Omit<LogEntry, 'id'>, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    if (!formData.project || !formData.observations) {
        toast({
            variant: 'destructive',
            title: 'Campos obrigatórios',
            description: 'Por favor, preencha os campos de projeto e observações.',
        });
        return;
    }

    const newEntry: LogEntry = {
      ...formData,
      id: entry?.id || `L${Date.now().toString().slice(-4)}`,
    };
    onSave(newEntry);
    toast({
        title: entry ? 'Apontamento Atualizado' : 'Apontamento Adicionado',
        description: `O apontamento no projeto "${newEntry.project}" foi salvo.`,
    })
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BookCopy className="w-6 h-6 text-primary" />
            {entry ? 'Editar Apontamento' : 'Adicionar Novo Apontamento'}
          </DialogTitle>
          <DialogDescription>
            Preencha os detalhes do apontamento no diário de obra.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="project" className="text-right">
              Projeto
            </Label>
            <Input id="project" value={formData.project} onChange={(e) => handleChange('project', e.target.value)} className="col-span-3" placeholder="Nome do Projeto" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="date" className="text-right">
              Data
            </Label>
            <Input id="date" type="date" value={formData.date} onChange={(e) => handleChange('date', e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="responsible" className="text-right">
              Responsável
            </Label>
            <Input id="responsible" value={formData.responsible} onChange={(e) => handleChange('responsible', e.target.value)} className="col-span-3" placeholder="Nome do Responsável" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Disciplina</Label>
            <Select value={formData.discipline} onValueChange={(value) => handleChange('discipline', value)}>
                <SelectTrigger className="col-span-3">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Engineering">Engenharia</SelectItem>
                    <SelectItem value="Design">Design</SelectItem>
                    <SelectItem value="Management">Gestão</SelectItem>
                    <SelectItem value="QA">Qualidade</SelectItem>
                </SelectContent>
            </Select>
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Tipo</Label>
            <Select value={formData.type} onValueChange={(value) => handleChange('type', value)}>
                <SelectTrigger className="col-span-3">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Meeting">Reunião</SelectItem>
                    <SelectItem value="Decision">Decisão</SelectItem>
                    <SelectItem value="Occurrence">Ocorrência</SelectItem>
                    <SelectItem value="Action">Ação</SelectItem>
                </SelectContent>
            </Select>
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Status</Label>
            <Select value={formData.status} onValueChange={(value) => handleChange('status', value)}>
                <SelectTrigger className="col-span-3">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Open">Aberto</SelectItem>
                    <SelectItem value="In Progress">Em Andamento</SelectItem>
                    <SelectItem value="Done">Concluído</SelectItem>
                    <SelectItem value="Canceled">Cancelado</SelectItem>
                </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="observations" className="text-right pt-2">
              Observações
            </Label>
             <Textarea id="observations" value={formData.observations} onChange={(e) => handleChange('observations', e.target.value)} className="col-span-3" placeholder="Descreva o apontamento..." />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancelar
            </Button>
          </DialogClose>
          <Button type="button" onClick={handleSave}>Salvar Apontamento</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
