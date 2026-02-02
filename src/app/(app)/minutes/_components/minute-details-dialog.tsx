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
import { useToast } from '@/hooks/use-toast';
import type { Ata } from '@/lib/types';
import { ClipboardCheck, FileText } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { BotIcon } from '@/components/icons/bot-icon';

interface MinuteDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  minute: Ata | null;
}

export function MinuteDetailsDialog({ open, onOpenChange, minute }: MinuteDetailsDialogProps) {
  const { toast } = useToast();

  const handleCopy = () => {
    if (!minute) return;

    const contentToCopy = `
Ata de Reunião
---------------------------------
Assunto: ${minute.subject}
Data: ${minute.date}
Disciplinas: ${minute.discipline.join(', ')}
Responsáveis: ${minute.responsibles.join(', ')}
Status: ${minute.status}
---------------------------------

Transcrição/Resumo da Reunião:
${minute.summary || minute.subject}
    `;
    navigator.clipboard.writeText(contentToCopy.trim());
    toast({
      title: 'Conteúdo Copiado!',
      description: 'A ata foi copiada para a área de transferência.',
    });
  };

  if (!minute) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl h-[70vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="w-6 h-6 text-primary" />
            Detalhes da Ata
          </DialogTitle>
          <DialogDescription>
            {minute.subject}
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex-1 space-y-4 py-4 overflow-y-auto">
            {minute.isGenerated && (
                <Badge variant="secondary" className="gap-2 border-primary/30">
                    <BotIcon className="w-4 h-4 text-primary" />
                    Gerado por Berta AI
                </Badge>
            )}
            <p className="text-sm text-muted-foreground whitespace-pre-wrap font-mono bg-card p-4 rounded-md">
                {minute.summary || minute.subject}
            </p>
        </div>
        
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Fechar</Button>
          </DialogClose>
          <Button onClick={handleCopy}>
            <ClipboardCheck className="mr-2" />
            Copiar Texto
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
