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
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import type { Task } from '@/lib/types';
import { Clipboard, ClipboardCheck, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';


interface GenerateMinuteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tasks: Task[];
}

export function GenerateMinuteDialog({ open, onOpenChange, tasks }: GenerateMinuteDialogProps) {
  const [selectedTaskIds, setSelectedTaskIds] = React.useState<Set<string>>(new Set());
  const [generatedMinute, setGeneratedMinute] = React.useState<string | null>(null);
  const { toast } = useToast();
  
  const handleToggleTask = (taskId: string) => {
    setSelectedTaskIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(taskId)) {
        newSet.delete(taskId);
      } else {
        newSet.add(taskId);
      }
      return newSet;
    });
  };

  const handleGenerateMinute = () => {
    const selectedTasks = tasks.filter(task => selectedTaskIds.has(task.id));
    if (selectedTasks.length === 0) {
        toast({
            variant: 'destructive',
            title: 'Nenhuma tarefa selecionada',
            description: 'Por favor, selecione pelo menos uma tarefa para gerar a ata.',
        });
      return;
    }

    const today = format(new Date(), "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
    const minuteHeader = `Ata de Reunião Semanal - Cliente\nData: ${today}\n\n--- PONTOS DISCUTIDOS ---\n\n`;
    
    const minuteBody = selectedTasks
      .map(task => `[${task.status}] ${task.title} (Responsável: ${task.responsible}, Prazo: ${format(new Date(task.dueDate), 'dd/MM/yyyy')})`)
      .join('\n');
      
    const minuteFooter = `\n\n--- PRÓXIMOS PASSOS ---\n\n(A definir na reunião)`;

    setGeneratedMinute(minuteHeader + minuteBody + minuteFooter);
  };
  
  const handleCopyToClipboard = () => {
    if (generatedMinute) {
      navigator.clipboard.writeText(generatedMinute);
      toast({
          title: 'Ata copiada!',
          description: 'O texto da ata foi copiado para a área de transferência.',
      });
    }
  }

  const handleClose = (isOpen: boolean) => {
    if (!isOpen) {
      // Reset state on close with a small delay for the animation
      setTimeout(() => {
        setSelectedTaskIds(new Set());
        setGeneratedMinute(null);
      }, 200);
    }
    onOpenChange(isOpen);
  };

  const activeTasks = tasks.filter(t => t.status !== 'Done');

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
             <Sparkles className="w-5 h-5 text-primary" /> Gerador de Ata Semanal
          </DialogTitle>
          <DialogDescription>
            Selecione as tarefas mais importantes para incluir na pauta da reunião com o cliente.
          </DialogDescription>
        </DialogHeader>
        
        {generatedMinute ? (
            <div className="space-y-4 pt-4">
                <Textarea
                    readOnly
                    value={generatedMinute}
                    className="h-64 bg-secondary font-mono text-xs"
                />
                <div className="flex justify-end gap-2">
                     <Button variant="ghost" onClick={() => setGeneratedMinute(null)}>Voltar</Button>
                     <Button onClick={handleCopyToClipboard}>
                        <ClipboardCheck className="mr-2" /> Copiar Texto
                     </Button>
                </div>
            </div>
        ) : (
            <>
                <ScrollArea className="h-72 pr-4 border-y border-border/50 -mx-6 px-6 py-4">
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-muted-foreground">Tarefas Ativas (Open & In Progress)</h4>
                    {activeTasks.length > 0 ? activeTasks.map(task => (
                        <div key={task.id} className="flex items-center space-x-3 p-2 rounded-md hover:bg-secondary transition-colors">
                          <Checkbox
                            id={`task-${task.id}`}
                            checked={selectedTaskIds.has(task.id)}
                            onCheckedChange={() => handleToggleTask(task.id)}
                          />
                          <Label htmlFor={`task-${task.id}`} className="flex-1 cursor-pointer">
                            <p className="font-medium text-foreground/90">{task.title}</p>
                            <p className="text-xs text-muted-foreground">{task.project} • Prazo: {format(new Date(task.dueDate), 'dd/MM/yyyy')}</p>
                          </Label>
                        </div>
                      )) : (
                        <div className="text-center text-muted-foreground py-10">
                            <p>Nenhuma tarefa ativa para exibir.</p>
                        </div>
                      )
                    }
                  </div>
                </ScrollArea>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancelar</Button>
                    </DialogClose>
                  <Button onClick={handleGenerateMinute} disabled={activeTasks.length === 0}>
                    <Clipboard className="mr-2" />
                    Gerar Pauta ({selectedTaskIds.size})
                  </Button>
                </DialogFooter>
            </>
        )}
      </DialogContent>
    </Dialog>
  );
}
