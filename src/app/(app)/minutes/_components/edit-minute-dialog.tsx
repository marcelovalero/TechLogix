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
import type { Ata, AtaStatus, AtaType } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { BookCopy } from 'lucide-react';

interface EditMinuteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  minute: Partial<Ata> | null;
  onSave: (minute: Ata) => void;
}

const defaultMinute: Omit<Ata, 'id'> = {
  date: new Date().toISOString().split('T')[0],
  project: '',
  discipline: 'Engenharia',
  responsibles: [],
  type: 'Ação',
  status: 'Aberto',
  subject: '',
};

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

  const handleResponsiblesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const responsiblesArray = e.target.value.split(',').map((r) => r.trim()).filter(Boolean);
    handleChange('responsibles', responsiblesArray);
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
      id: formData.id || `ATA-AI-${Date.now().toString().slice(-4)}`,
    };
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
          <DialogDescription>Preencha os detalhes da ata no diário de obra.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="project" className="text-right">
              Projeto
            </Label>
            <Input
              id="project"
              value={formData.project || ''}
              onChange={(e) => handleChange('project', e.target.value)}
              className="col-span-3"
              placeholder="Nome do Projeto"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="date" className="text-right">
              Data
            </Label>
            <Input
              id="date"
              type="date"
              value={formData.date || ''}
              onChange={(e) => handleChange('date', e.target.value)}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="responsibles" className="text-right">
              Responsáveis
            </Label>
            <Input
              id="responsibles"
              value={formData.responsibles?.join(', ') || ''}
              onChange={handleResponsiblesChange}
              className="col-span-3"
              placeholder="Nomes, separados por vírgula"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Disciplina</Label>
            <Select value={formData.discipline} onValueChange={(value) => handleChange('discipline', value)}>
              <SelectTrigger className="col-span-3">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Engenharia">Engenharia</SelectItem>
                <SelectItem value="Arquitetura">Arquitetura</SelectItem>
                <SelectItem value="Design">Design</SelectItem>
                <SelectItem value="Gestão">Gestão</SelectItem>
                <SelectItem value="Qualidade">Qualidade</SelectItem>
                <SelectItem value="Coordenação">Coordenação</SelectItem>
                <SelectItem value="Cliente">Cliente</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Tipo</Label>
            <Select value={formData.type} onValueChange={(value: AtaType) => handleChange('type', value)}>
              <SelectTrigger className="col-span-3">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Reunião">Reunião</SelectItem>
                <SelectItem value="Decisão">Decisão</SelectItem>
                <SelectItem value="Ocorrência">Ocorrência</SelectItem>
                <SelectItem value="Ação">Ação</SelectItem>
                <SelectItem value="Informativo">Informativo</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Status</Label>
            <Select value={formData.status} onValueChange={(value: AtaStatus) => handleChange('status', value)}>
              <SelectTrigger className="col-span-3">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Aberto">Aberto</SelectItem>
                <SelectItem value="Em Andamento">Em Andamento</SelectItem>
                <SelectItem value="Pendente">Pendente</SelectItem>
                <SelectItem value="Concluído">Concluído</SelectItem>
                <SelectItem value="Cancelado">Cancelado</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="subject" className="text-right pt-2">
              Assunto
            </Label>
            <Textarea
              id="subject"
              value={formData.subject || ''}
              onChange={(e) => handleChange('subject', e.target.value)}
              className="col-span-3"
              placeholder="Descreva o apontamento..."
            />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancelar
            </Button>
          </DialogClose>
          <Button type="button" onClick={handleSave}>
            Salvar Ata
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
