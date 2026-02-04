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
import type { AssessmentResult } from '@/lib/types';
import { SkillsRadarChart } from '@/app/(app)/team/[memberId]/_components/skills-radar-chart';

interface AssessmentResultsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  result: AssessmentResult | null;
}

export function AssessmentResultsDialog({ open, onOpenChange, result }: AssessmentResultsDialogProps) {
  if (!result) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Resultado do Teste: {result.testType}</DialogTitle>
          <DialogDescription>
            Análise concluída em: {new Date(result.completedAt).toLocaleDateString('pt-BR')}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
            <SkillsRadarChart data={result.scores.map(s => ({...s, description: s.subject, name: s.subject}))} />
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Fechar
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
