'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import type { Ata } from '@/lib/types';
import { BotIcon } from '@/components/icons/bot-icon';

interface MinuteDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  minute: Ata | null;
}

export function MinuteDetailsDialog({ open, onOpenChange, minute }: MinuteDetailsDialogProps) {
  if (!minute) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold font-headline text-primary flex items-center gap-2">
            {minute.isGenerated && <BotIcon className="w-6 h-6" />}
            {minute.subject}
          </DialogTitle>
          <DialogDescription>
            No projeto <span className="text-foreground">{minute.project}</span> • Disciplina: <span className="text-foreground">{minute.discipline.join(', ')}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-6 mt-4 text-sm">
            <div className="col-span-2 space-y-6">
                {minute.summary && (
                    <div>
                        <h4 className="font-semibold mb-2">Resumo</h4>
                        <p className="text-muted-foreground whitespace-pre-wrap">{minute.summary}</p>
                    </div>
                )}
            </div>
            <div className="col-span-1 space-y-6">
                <div>
                    <h4 className="font-semibold mb-2 text-muted-foreground">Status</h4>
                    <Badge variant={minute.status === 'Concluído' ? 'secondary' : 'default'}>{minute.status}</Badge>
                </div>
                <div>
                    <h4 className="font-semibold mb-2 text-muted-foreground">Responsáveis</h4>
                     <p className="text-foreground">{minute.responsibles.join(', ')}</p>
                </div>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
