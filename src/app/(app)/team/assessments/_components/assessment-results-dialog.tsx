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
import type { AssessmentResult } from '@/lib/types';
import { SkillsRadarChart } from '@/app/(app)/team/[memberId]/_components/skills-radar-chart';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface AssessmentResultsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  results: AssessmentResult[] | null;
  isManager: boolean;
  onUpdateResult: (result: AssessmentResult) => void;
}

export function AssessmentResultsDialog({ open, onOpenChange, results, isManager, onUpdateResult }: AssessmentResultsDialogProps) {
  const [viewedResultIndex, setViewedResultIndex] = useState(0);

  useEffect(() => {
    // Reset to the latest result when the dialog opens with new data
    if (open) {
      setViewedResultIndex(0);
    }
  }, [open, results]);

  if (!results || results.length === 0) return null;

  const result = results[viewedResultIndex];
  
  if (!result) return null;

  const handleRequestReset = () => {
    onUpdateResult({ ...result, request_reset: true });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
           <div className="flex justify-between items-start">
            <div>
                <DialogTitle>Resultado do Teste: {result.testType}</DialogTitle>
                <DialogDescription>
                    Análise concluída em: {new Date(result.completedAt).toLocaleDateString('pt-BR')}
                </DialogDescription>
            </div>
            {isManager && results.length > 1 && (
                <Select value={String(viewedResultIndex)} onValueChange={(val) => setViewedResultIndex(Number(val))}>
                    <SelectTrigger className="w-[220px]">
                        <SelectValue placeholder="Histórico de Avaliações" />
                    </SelectTrigger>
                    <SelectContent>
                        {results.map((res, index) => (
                            <SelectItem key={res.completedAt} value={String(index)}>
                                {new Date(res.completedAt).toLocaleString('pt-BR')}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            )}
        </div>
        </DialogHeader>

        <div className="py-4">
            <SkillsRadarChart data={result.scores.map(s => ({...s, description: s.subject, name: s.subject}))} />
        </div>

        <DialogFooter className="justify-between">
            <div>
                 {!isManager && !result.request_reset && (
                    <Button type="button" variant="secondary" onClick={handleRequestReset}>
                        Solicitar Refazer Teste
                    </Button>
                )}
            </div>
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
