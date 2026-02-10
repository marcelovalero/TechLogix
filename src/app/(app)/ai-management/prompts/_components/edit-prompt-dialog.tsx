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
import { Textarea } from '@/components/ui/textarea';
import type { Prompt } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Terminal } from 'lucide-react';

interface EditPromptDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  prompt: Prompt | null;
  onSave: (prompt: Prompt) => void;
}

const defaultPrompt: Omit<Prompt, 'id'> = {
  title: '',
  description: '',
  prompt: '',
  version: '1.0',
  purpose: '',
  preferredAIId: '',
  fallbackAIId: '',
};

export function EditPromptDialog({ open, onOpenChange, prompt, onSave }: EditPromptDialogProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState(defaultPrompt);

  useEffect(() => {
    if (open) {
      if (prompt) {
        setFormData(prompt);
      } else {
        setFormData(defaultPrompt);
      }
    }
  }, [prompt, open]);

  const handleChange = (field: keyof Omit<Prompt, 'id'>, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    if (!formData.title || !formData.prompt) {
      toast({
        variant: 'destructive',
        title: 'Campos obrigatórios',
        description: 'Por favor, preencha o título e o conteúdo da instrução.',
      });
      return;
    }

    const newPrompt: Prompt = {
      ...formData,
      id: prompt?.id || `prompt-${Date.now()}`,
    };

    onSave(newPrompt);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Terminal className="w-6 h-6 text-primary" />
            {prompt ? 'Editar Instrução de Trabalho' : 'Adicionar Nova Instrução'}
          </DialogTitle>
          <DialogDescription>
            Crie ou modifique as instruções que definem a personalidade e a tarefa de um assistente de IA.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="title">Título</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="Ex: Auditoria de Compatibilização de Projetos"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="purpose">Finalidade</Label>
              <Input
                id="purpose"
                value={formData.purpose}
                onChange={(e) => handleChange('purpose', e.target.value)}
                placeholder="Ex: Análise de conflitos"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="version">Versão</Label>
              <Input
                id="version"
                value={formData.version}
                onChange={(e) => handleChange('version', e.target.value)}
                placeholder="Ex: 1.0"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Descrição</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Descreva o objetivo e o resultado esperado desta instrução."
              className="h-20"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="prompt-content">Instruções de Trabalho (Prompt)</Label>
            <Textarea
              id="prompt-content"
              value={formData.prompt}
              onChange={(e) => handleChange('prompt', e.target.value)}
              className="h-64 font-mono text-xs"
              placeholder="ATUE COMO..."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="preferredAIId">IA Preferencial (ID do Assistente)</Label>
              <Input
                id="preferredAIId"
                value={formData.preferredAIId || ''}
                onChange={(e) => handleChange('preferredAIId', e.target.value)}
                placeholder="Ex: ai-01"
              />
            </div>
             <div className="space-y-2">
              <Label htmlFor="fallbackAIId">IA de Fallback (ID do Assistente)</Label>
              <Input
                id="fallbackAIId"
                value={formData.fallbackAIId || ''}
                onChange={(e) => handleChange('fallbackAIId', e.target.value)}
                placeholder="Ex: ai-02"
              />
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
            Salvar Instrução
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
