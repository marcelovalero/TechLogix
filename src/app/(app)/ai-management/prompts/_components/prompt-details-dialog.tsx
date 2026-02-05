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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface PromptDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  prompt: Prompt | null;
  currentUserRole: UserRole;
  onEdit: (prompt: Prompt) => void;
  onDelete: (promptId: string) => void;
}

export function PromptDetailsDialog({ open, onOpenChange, prompt, currentUserRole, onEdit, onDelete }: PromptDetailsDialogProps) {
  const { toast } = useToast();
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = React.useState(false);

  const handleCopy = () => {
    if (!prompt) return;
    navigator.clipboard.writeText(prompt.prompt);
    toast({
      title: 'Instruções Copiadas!',
      description: 'O conteúdo das instruções foi copiado para a área de transferência.',
    });
  };

  const handleEdit = () => {
    if (prompt) {
      onEdit(prompt);
    }
  };

  const handleDeleteConfirm = () => {
    if (prompt) {
        onDelete(prompt.id);
        setIsDeleteAlertOpen(false);
    }
  };

  if (!prompt) return null;

  const canManage = currentUserRole === 'Admin' || currentUserRole === 'Gestor de Projetos' || currentUserRole === 'Gestor de Obra';

  return (
    <>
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
                    <Button variant="ghost" size="sm" onClick={handleEdit}>
                      <Edit className="mr-2" /> Editar
                    </Button>
                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={() => setIsDeleteAlertOpen(true)}>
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
                      <Copy className="mr-2" /> Copiar Instruções
                  </Button>
              </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita e excluirá permanentemente a instrução: "{prompt.title}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={handleDeleteConfirm}
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
