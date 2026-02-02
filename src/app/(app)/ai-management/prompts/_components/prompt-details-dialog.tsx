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
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import type { Prompt, UserRole } from '@/lib/types';
import { Copy, Edit, Trash2, Terminal } from 'lucide-react';

interface PromptDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  prompt: Prompt | null;
  currentUserRole: UserRole;
}

export function PromptDetailsDialog({ open, onOpenChange, prompt, currentUserRole }: PromptDetailsDialogProps) {
  const { toast } = useToast();

  const handleCopy = () => {
    if (!prompt) return;
    navigator.clipboard.writeText(prompt.prompt);
    toast({
      title: 'Prompt Copiado!',
      description: 'O conteúdo do prompt foi copiado para a área de transferência.',
    });
  };

  if (!prompt) return null;

  const canManage = currentUserRole === 'Admin' || currentUserRole === 'Gestor de Projetos' || currentUserRole === 'Gestor de Obra';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl h-[70vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Terminal className="w-6 h-6 text-primary" />
            {prompt.title}
          </DialogTitle>
          <DialogDescription>
            {prompt.description}
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 py-4 overflow-y-auto">
            <Textarea
                readOnly
                value={prompt.prompt}
                className="h-full w-full resize-none bg-secondary/30 font-mono text-sm"
            />
        </div>

        <DialogFooter className="justify-between">
            <div>
              {canManage && (
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Edit className="mr-2" /> Editar
                  </Button>
                  <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                    <Trash2 className="mr-2" /> Excluir
                  </Button>
                </div>
              )}
            </div>
            <div className="flex gap-2">
                <DialogClose asChild>
                    <Button variant="outline">Fechar</Button>
                </DialogClose>
                <Button onClick={handleCopy}>
                    <Copy className="mr-2" /> Copiar Prompt
                </Button>
            </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
