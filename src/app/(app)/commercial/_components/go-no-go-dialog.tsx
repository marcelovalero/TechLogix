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
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { goNoGoQuestions } from '@/lib/data';
import type { GoNoGoCategory } from '@/lib/types';
import { Rocket } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface GoNoGoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GoNoGoDialog({ open, onOpenChange }: GoNoGoDialogProps) {
  const { toast } = useToast();
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const totalQuestions = goNoGoQuestions.length;
  const checkedCount = Object.values(checkedItems).filter(Boolean).length;
  const allChecked = totalQuestions === checkedCount;

  const handleCheckChange = (question: string) => {
    setCheckedItems(prev => ({...prev, [question]: !prev[question]}));
  };

  const handleDecision = (decision: 'Go' | 'No-Go') => {
    toast({
        title: `Decisão: ${decision}`,
        description: 'A análise foi registrada (simulação).',
    });
    onOpenChange(false);
  }
  
  const groupedQuestions = goNoGoQuestions.reduce((acc, item) => {
    (acc[item.category] = acc[item.category] || []).push(item.question);
    return acc;
  }, {} as Record<GoNoGoCategory, string[]>);

  useEffect(() => {
    if (!open) {
      setCheckedItems({});
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Rocket className="w-6 h-6 text-primary" />
            Análise Estratégica Go/No-Go
          </DialogTitle>
          <DialogDescription>
            Use este checklist para uma decisão rápida e fundamentada sobre prosseguir com a proposta.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4 max-h-[60vh] overflow-y-auto pr-4">
            {Object.entries(groupedQuestions).map(([category, questions]) => (
                <div key={category}>
                    <h4 className="font-semibold mb-2">{category}</h4>
                    <div className="space-y-2 pl-2">
                        {questions.map((q, i) => (
                            <div key={i} className="flex items-center space-x-2">
                                <Checkbox id={`${category}-${i}`} checked={!!checkedItems[q]} onCheckedChange={() => handleCheckChange(q)} />
                                <Label htmlFor={`${category}-${i}`} className="font-normal leading-tight">{q}</Label>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="ghost">Cancelar</Button>
          </DialogClose>
          <Button type="button" variant="destructive" onClick={() => handleDecision('No-Go')}>
            No-Go
          </Button>
          <Button type="button" onClick={() => handleDecision('Go')} disabled={!allChecked}>
            Go
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
