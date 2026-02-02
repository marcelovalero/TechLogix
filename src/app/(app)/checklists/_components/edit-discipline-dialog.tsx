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
import { useToast } from '@/hooks/use-toast';
import type { DisciplineInfo } from '@/lib/types';
import { ListChecks } from 'lucide-react';

interface EditDisciplineDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (discipline: DisciplineInfo) => void;
}

export function EditDisciplineDialog({ open, onOpenChange, onSave }: EditDisciplineDialogProps) {
  const { toast } = useToast();
  const [name, setName] = React.useState('');
  const [id, setId] = React.useState('');

  const handleSave = () => {
    if (!name || !id) {
      toast({
        variant: 'destructive',
        title: 'Campos obrigatórios',
        description: 'Por favor, preencha o nome e a sigla da disciplina.',
      });
      return;
    }

    const newDiscipline: DisciplineInfo = {
      id: id.toUpperCase(),
      name,
      // Generate a random HSL color
      color: `hsl(${Math.floor(Math.random() * 360)}, 70%, 50%)`,
    };

    onSave(newDiscipline);
    toast({
      title: 'Disciplina Adicionada',
      description: `A disciplina "${name}" foi adicionada com sucesso.`,
    });
    onOpenChange(false);
    setName('');
    setId('');
  };

  React.useEffect(() => {
    if (!open) {
      setName('');
      setId('');
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ListChecks className="w-6 h-6 text-primary" />
            Adicionar Nova Disciplina
          </DialogTitle>
          <DialogDescription>
            Crie uma nova disciplina para associar aos checklists.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="discipline-name" className="text-right">
              Nome
            </Label>
            <Input
              id="discipline-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="col-span-3"
              placeholder="Ex: Estrutura Metálica"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="discipline-id" className="text-right">
              Sigla
            </Label>
            <Input
              id="discipline-id"
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="col-span-3"
              placeholder="Ex: EST-MET"
              maxLength={8}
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
            Salvar Disciplina
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
