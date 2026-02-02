'use client';

import * as React from 'react';
import { v4 as uuidv4 } from 'uuid';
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
import { useToast } from '@/hooks/use-toast';
import type { Checklist, DisciplineInfo } from '@/lib/types';
import { PlusCircle, Upload, X } from 'lucide-react';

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
  const [description, setDescription] = React.useState('');
  const [imagePreview, setImagePreview] = React.useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast({
          variant: 'destructive',
          title: 'Arquivo inválido',
          description: 'Por favor, selecione um arquivo de imagem.',
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (!name || !disciplineId) {
      toast({
        variant: 'destructive',
        title: 'Campos obrigatórios',
        description: 'Preencha os campos "Item" e "Disciplina" para criar o checklist.',
      });
      return;
    }

    const newChecklist: Checklist = {
      id: `CHK-ITEM-${Date.now()}`,
      disciplineId,
      name,
      description,
      status: 'pending',
      imageUrl: imagePreview || undefined,
    };

    onSave(newChecklist);
    onOpenChange(false);
  };
  
  React.useEffect(() => {
    if (!open) {
      setName('');
      setDisciplineId('');
      setDescription('');
      setImagePreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <PlusCircle className="w-6 h-6 text-primary" />
            Adicionar Item de Checklist
          </DialogTitle>
          <DialogDescription>
            Preencha os detalhes do novo item de verificação.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="item-name" className="text-right">
              Item
            </Label>
            <Input
              id="item-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="col-span-3"
              placeholder="Ex: Verificar pé-direito mínimo sob vigas"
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
            <Label htmlFor="description" className="text-right pt-2">
              Descrição
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="col-span-3 h-24"
              placeholder="Descreva com mais detalhes o que deve ser verificado..."
            />
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="image" className="text-right pt-2">
              Imagem
            </Label>
            <div className="col-span-3">
              <Input
                id="image-upload"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
                ref={fileInputRef}
              />
              {imagePreview ? (
                <div className="relative w-full h-40 border rounded-md">
                   <Image src={imagePreview} alt="Preview" layout="fill" objectFit="contain" className="rounded-md" />
                   <Button 
                    variant="destructive" 
                    size="icon" 
                    className="absolute top-2 right-2 h-6 w-6"
                    onClick={() => {
                      setImagePreview(null);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                   >
                     <X className="h-4 w-4" />
                   </Button>
                </div>
              ) : (
                <Button
                  variant="outline"
                  className="w-full h-40 border-dashed"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Upload className="w-8 h-8" />
                    <span>Adicionar Imagem</span>
                  </div>
                </Button>
              )}
            </div>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancelar
            </Button>
          </DialogClose>
          <Button type="button" onClick={handleSave}>
            Salvar Item
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
