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
import { Textarea } from '@/components/ui/textarea';
import type { Task } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { generateEmailFromTask, type GenerateEmailOutput } from '@/ai/flows/generate-email-flow';
import { Mail, Loader2, Clipboard, Copy } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface GenerateEmailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task: Task | null;
}

export function GenerateEmailDialog({ open, onOpenChange, task }: GenerateEmailDialogProps) {
  const { toast } = useToast();
  const [loading, setLoading] = React.useState(false);
  const [generatedEmail, setGeneratedEmail] = React.useState<GenerateEmailOutput | null>(null);

  React.useEffect(() => {
    if (open && task && !generatedEmail) {
      setLoading(true);
      generateEmailFromTask({
        title: task.title,
        project: task.project,
        description: task.description,
        responsible: task.responsible,
        dueDate: task.dueDate,
        assignees: task.assignees.map(a => ({ name: a.name, email: a.email })),
      })
        .then(setGeneratedEmail)
        .catch(err => {
          console.error(err);
          if (err instanceof Error && err.message === 'AI_NOT_CONFIGURED') {
            toast({
                variant: 'destructive',
                title: 'IA não configurada',
                description: 'A geração de e-mail por IA não está configurada. Por favor, contate o administrador.',
            });
          } else {
            toast({
              variant: 'destructive',
              title: 'Erro ao gerar e-mail',
              description: 'A IA não conseguiu gerar o e-mail. Tente novamente.',
            });
          }
          onOpenChange(false); // Close dialog on error
        })
        .finally(() => setLoading(false));
    }
  }, [open, task, generatedEmail, onOpenChange, toast]);

  const handleClose = (isOpen: boolean) => {
    if (!isOpen) {
      setTimeout(() => {
        setGeneratedEmail(null);
      }, 200);
    }
    onOpenChange(isOpen);
  };
  
  const copyToClipboard = (text: string, fieldName: string) => {
      navigator.clipboard.writeText(text);
      toast({
          title: `${fieldName} copiado!`,
          description: `O conteúdo do campo ${fieldName} foi copiado.`,
      })
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-primary" />
            Gerar E-mail da Tarefa
          </DialogTitle>
          <DialogDescription>
            A IA gerou um rascunho de e-mail para a tarefa: "{task?.title}". Revise e copie o conteúdo.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          {loading ? (
            <div className="space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-64 w-full" />
            </div>
          ) : generatedEmail ? (
            <>
              <div className="space-y-2">
                <Label htmlFor="email-to">Para</Label>
                <div className="flex gap-2">
                    <Input id="email-to" value={generatedEmail.to} readOnly />
                    <Button variant="outline" size="icon" onClick={() => copyToClipboard(generatedEmail.to, "Destinatários")}>
                        <Copy className="h-4 w-4" />
                    </Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email-subject">Assunto</Label>
                <div className="flex gap-2">
                    <Input id="email-subject" value={generatedEmail.subject} readOnly />
                    <Button variant="outline" size="icon" onClick={() => copyToClipboard(generatedEmail.subject, "Assunto")}>
                        <Copy className="h-4 w-4" />
                    </Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email-body">Corpo</Label>
                 <div className="flex gap-2 items-start">
                    <Textarea id="email-body" value={generatedEmail.body} readOnly className="h-64 font-sans" />
                    <Button variant="outline" size="icon" onClick={() => copyToClipboard(generatedEmail.body, "Corpo")}>
                        <Copy className="h-4 w-4" />
                    </Button>
                </div>
              </div>
            </>
          ) : null}
        </div>
        
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Fechar</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
