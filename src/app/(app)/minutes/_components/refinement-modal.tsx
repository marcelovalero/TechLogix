'use client';

import * as React from 'react';
import { useState, useEffect } from 'react';
import type { Task, TaskPriority } from '@/lib/types';
import { intelligenceService } from '@/services/intelligenceService';
import { refineText, TextRefinerOutput } from '@/ai/flows/text-refiner-flow';
import { Loader2, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface RefinementModalProps {
  rawText: string;
  projectId: string;
  existingTasks: Task[];
  onFinalize: (decision: 'CREATE_NEW' | 'UPDATE_SIMILAR' | 'CANCEL', data: { refinedText?: string; detectedSeverity?: TaskPriority; taskIdToUpdate?: string; }) => void;
  onMerge: (originalTask: Task, newData: {rawText: string, refinedText: string}) => void;
}

export function RefinementModal({ rawText, projectId, existingTasks, onFinalize, onMerge }: RefinementModalProps) {
  const [step, setStep] = useState<'analyzing' | 'comparison'>('analyzing');
  const [aiSuggestion, setAiSuggestion] = useState<TextRefinerOutput | null>(null);
  const [editedText, setEditedText] = useState('');
  const [duplicates, setDuplicates] = useState<Task[]>([]);

  useEffect(() => {
    async function analyze() {
      try {
        const [similar, refined] = await Promise.all([
          intelligenceService.findSimilarItems(projectId, rawText, existingTasks),
          refineText({ userInput: rawText })
        ]);
        
        setDuplicates(similar);
        setAiSuggestion(refined);
        setEditedText(refined.refinedText);
        setStep('comparison');
      } catch (error) {
        console.error("Analysis failed, proceeding without AI.", error);
        onFinalize('CREATE_NEW', { refinedText: rawText });
      }
    }
    if (rawText) {
      analyze();
    }
  }, [rawText, projectId, existingTasks, onFinalize]);

  if (step === 'analyzing') {
    return (
      <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-6 z-50">
        <div className="flex items-center gap-4 text-white">
          <Loader2 className="animate-spin w-8 h-8 text-primary" />
          <p>IA Berton analisando duplicados e refinando texto...</p>
        </div>
      </div>
    );
  }
  
  const mapSeverity = (severity: 'BAIXA' | 'MEDIA' | 'ALTA' | undefined): TaskPriority => {
    if (severity === 'BAIXA') return 'Low';
    if (severity === 'MEDIA') return 'Medium';
    if (severity === 'ALTA') return 'High';
    return 'None';
  }

  const handleFinalize = () => {
    onFinalize('CREATE_NEW', {
        refinedText: editedText,
        detectedSeverity: mapSeverity(aiSuggestion?.detectedSeverity)
    })
  }
  
  const handleUpdate = (taskId: string) => {
    onFinalize('UPDATE_SIMILAR', {
        taskIdToUpdate: taskId,
        refinedText: editedText,
    })
  }

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-6 z-50">
      <div className="bg-card w-full max-w-5xl rounded-2xl border border-border flex flex-col h-[85vh]">
        
        <div className="p-4 border-b border-border">
          <h3 className="font-semibold text-lg text-foreground">Revisão Assistida por IA</h3>
          <p className="text-sm text-muted-foreground">Revise a sugestão da IA e verifique possíveis duplicatas antes de criar a tarefa.</p>
        </div>
        
        {duplicates.length > 0 && (
          <div className="p-4 bg-health-warning/10 border-b border-health-warning/20 text-health-warning-foreground font-bold text-sm">
            ⚠️ Atenção: {duplicates.length} iten(s) similar(es) encontrado(s) nesta obra.
            <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
              {duplicates.map(d => (
                <div key={d.id} className="p-2 border border-health-warning/30 rounded-md bg-health-warning/5 flex items-center justify-between">
                  <p className="truncate pr-2">#{d.id.substring(0, 6)}: {d.subject}</p>
                  <Button size="sm" variant="outline" className="text-health-warning-foreground border-health-warning/50 h-7" onClick={() => handleUpdate(d.id)}>
                    Mesclar Anotação
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex-1 grid grid-cols-2 gap-px bg-border overflow-hidden">
          <div className="bg-card p-6 space-y-4 overflow-y-auto">
            <h4 className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Texto Original</h4>
            <div className="text-foreground/80 text-sm leading-relaxed whitespace-pre-wrap">{rawText}</div>
          </div>

          <div className="bg-background p-6 space-y-4 flex flex-col">
            <h4 className="text-xs text-primary uppercase font-bold tracking-widest flex justify-between">
              Sugestão IA Berton 
              <span className="text-xs text-muted-foreground font-normal">Editável</span>
            </h4>
            <Textarea 
              value={editedText}
              onChange={(e) => setEditedText(e.target.value)}
              className="flex-1 w-full bg-secondary border-border rounded-xl p-4 text-sm text-foreground focus-visible:ring-primary outline-none"
            />
             <div className="text-sm text-muted-foreground space-y-2 p-2 rounded-md bg-secondary/50 border border-border/50">
                <p className="flex items-center gap-2"><Zap className="w-4 h-4 text-primary"/> <strong className="text-foreground/90">Sugestão Técnica:</strong> <span className="italic">{aiSuggestion?.technicalSuggestion}</span></p>
                <p><strong className="text-foreground/90">Severidade Detectada:</strong> <span className="font-bold">{aiSuggestion?.detectedSeverity}</span></p>
             </div>
          </div>
        </div>

        <div className="p-4 border-t border-border flex justify-between items-center">
          <Button variant="ghost" onClick={() => onFinalize('CANCEL', {})}>
            Cancelar
          </Button>
          <div className="flex gap-3">
             <Button variant="outline" onClick={() => onFinalize('CREATE_NEW', { refinedText: rawText })}>
              Ignorar Sugestão e Criar
            </Button>
            <Button onClick={handleFinalize}>
              Aceitar e Criar Tarefa
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
