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
import type { ScheduleTask, EntityId } from '@/lib/types';
import { Link } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AddMeetingLinkDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task: ScheduleTask | null;
  onSave: (taskId: EntityId, link: string) => void;
}

export function AddMeetingLinkDialog({ open, onOpenChange, task, onSave }: AddMeetingLinkDialogProps) {
  const [link, setLink] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    if (task) {
      setLink(task.meetingLink || '');
    }
  }, [task]);

  const handleSave = () => {
    if (task) {
      if (!link.startsWith('http://') && !link.startsWith('https://')) {
        toast({
          variant: 'destructive',
          title: 'Link Inválido',
          description: 'Por favor, insira uma URL válida (ex: https://...).'
        });
        return;
      }
      onSave(task.id, link);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Link className="w-5 h-5 text-primary" />
            Adicionar Link da Reunião
          </DialogTitle>
          <DialogDescription>
            Cole o link da reunião (Teams, Meet, etc.) para a tarefa: "{task?.name}".
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="meeting-link">Link da Reunião</Label>
            <Input 
              id="meeting-link" 
              value={link} 
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://teams.microsoft.com/..."
            />
          </div>
        </div>
        
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancelar</Button>
          </DialogClose>
          <Button onClick={handleSave}>Salvar Link</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
