'use client';

import * as React from 'react';
import { v4 as uuidv4 } from 'uuid';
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
import { useToast } from '@/hooks/use-toast';
import type { Checklist, DisciplineInfo, ChecklistItem } from '@/lib/types';
import { PlusCircle } from 'lucide-react';

interface EditChecklistDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (checklist: Checklist) => void;
  disciplines: DisciplineInfo[];
}

export function EditChecklistDialog({ open, onOpenChange, onSave, disciplines }: EditChecklistDialogProps) {
  const { toast } = useToast();
  const [name, setName] = React.useState('');
  const [disciplineId, setDisciplineId] = React.useState('');
  const [items, setItems] = React.useState('');

  const handleSave = () => {
    if (!name || !disciplineId || !items) {
      toast({
        variant: 'destructive',
        title: 'Campos obrigatórios',
        description: 'Preencha todos os campos para criar o checklist.',
      });
      return;
    }

    const newItems: ChecklistItem[] = items
      .split('\n')
      .filter(line => line.trim() !== '')
      .map(line => ({
        id: uuidv4(),
        text: line.trim(),
        status: 'pending',
      }));
    
    if (newItems.length === 0) {
        toast({
            variant: 'destructive',
            title: 'Itens de verificação',
            description: 'Adicione pelo menos um item de verificação.',
        });
        return;
    }

    const newChecklist: Checklist = {
      id: `CHK-${disciplineId}-${Date.now()}`,
      disciplineId,
      name,
      items: newItems,
    };

    onSave(newChecklist);
    toast({
      title: 'Checklist Adicionado',
      description: `O checklist "${name}" foi criado com sucesso.`,
    });
    onOpenChange(false);
  };
  
  React.useEffect(() => {
    if (!open) {
      setName('');
      setDisciplineId('');
      setItems('');
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <PlusCircle className="w-6 h-6 text-primary" />
            Adicionar Novo Checklist
          </DialogTitle>
          <DialogDescription>
            Preencha os detalhes do novo checklist de verificação.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="checklist-name" className="text-right">
              Nome
            </Label>
            <Input
              id="checklist-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="col-span-3"
              placeholder="Ex: Verificação de Alvenaria Estrutural"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="discipline" className="text-right">
              Disciplina
            </Label>
            <Select value={disciplineId} onValueChange={setDisciplineId}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Selecione uma disciplina" />
              </SelectTrigger>
              <SelectContent>
                {disciplines.map((d) => (
                  <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="items" className="text-right pt-2">
              Itens
            </Label>
            <Textarea
              id="items"
              value={items}
              onChange={(e) => setItems(e.target.value)}
              className="col-span-3 h-40"
              placeholder="Adicione um item de verificação por linha..."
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
            Salvar Checklist
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
