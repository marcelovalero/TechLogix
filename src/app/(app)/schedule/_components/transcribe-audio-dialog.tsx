'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import type { ScheduleTask, AIIntegration, Task, AssigneeStatus } from '@/lib/types';
import { generateMinutesFromAudio } from '@/ai/flows/generate-minutes-from-audio-flow';
import { BotIcon } from '@/components/icons/bot-icon';
import { Loader2, Upload } from 'lucide-react';
import { teamMembers } from '@/lib/data';

interface TranscribeAudioDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task: ScheduleTask | null;
  onTranscriptionComplete: () => void;
}

export function TranscribeAudioDialog({
  open,
  onOpenChange,
  task,
  onTranscriptionComplete,
}: TranscribeAudioDialogProps) {
  const { toast } = useToast();
  const [loading, setLoading] = React.useState(false);
  const [audioFile, setAudioFile] = React.useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('audio/')) {
        toast({
            variant: 'destructive',
            title: 'Arquivo Inválido',
            description: 'Por favor, selecione um arquivo de áudio.',
        });
        return;
      }
      setAudioFile(file);
    }
  };

  const handleGenerate = async () => {
    if (!task || !audioFile) return;

    try {
      const storedIntegrations = localStorage.getItem('aiIntegrationsData');
      const integrations: AIIntegration[] = storedIntegrations ? JSON.parse(storedIntegrations) : [];
      const transcriptionIntegration = integrations.find(i => i.name === 'Genkit Transcription');

      if (!transcriptionIntegration || transcriptionIntegration.status !== 'Ativa') {
        toast({
          variant: 'destructive',
          title: 'IA não configurada',
          description: 'O serviço de transcrição não está ativo. Por favor, ative-o na Gestão de IA.',
        });
        return;
      }
    } catch (e) {
      console.error("Could not verify AI integration status:", e);
      toast({
          variant: 'destructive',
          title: 'Erro de Configuração',
          description: 'Não foi possível verificar a configuração da IA. Contate o suporte.',
      });
      return;
    }

    setLoading(true);

    const reader = new FileReader();
    reader.readAsDataURL(audioFile);

    reader.onloadend = async () => {
      try {
        const base64Audio = reader.result as string;

        const minuteData = await generateMinutesFromAudio({
          taskName: task.name,
          audioDataUri: base64Audio,
        });
        
        const responsiblesAsAssignees = teamMembers
          .filter(member => minuteData.responsibles.includes(member.name))
          .map(member => ({ member, status: 'Pendente' as AssigneeStatus }));

        const newTask: Task = {
            id: minuteData.id,
            date: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().split('T')[0],
            project: task.resource || 'Não especificado',
            discipline: minuteData.discipline ? [minuteData.discipline] : [],
            subject: minuteData.subject,
            responsibles: minuteData.responsibles,
            status: 'Aberto',
            summary: minuteData.summary,
            priority: 'Medium',
            assignees: responsiblesAsAssignees,
            comments: [],
        };

        const storedTasks: Task[] = JSON.parse(
          localStorage.getItem('tasksData') || '[]'
        );
        
        storedTasks.unshift(newTask);
        
        localStorage.setItem('tasksData', JSON.stringify(storedTasks));
        localStorage.setItem('new-task-notification', 'true');
        window.dispatchEvent(new Event('task-notification'));

        toast({
          title: 'Tarefa Gerada por IA!',
          description: `Uma nova tarefa baseada na ata de "${task.name}" foi criada no Logbook.`,
        });

        onTranscriptionComplete();
      } catch (error) {
        console.error('Failed to generate minutes:', error);
        if (error instanceof Error && error.message === 'AI_NOT_CONFIGURED') {
          toast({
            variant: 'destructive',
            title: 'IA não configurada',
            description:
              'O serviço de transcrição não está ativado. Por favor, contate o administrador para resolver o problema.',
          });
        } else {
          toast({
            variant: 'destructive',
            title: 'Erro na Transcrição',
            description:
              'Não foi possível gerar a ata a partir do áudio. Tente novamente.',
          });
        }
      } finally {
        handleClose(false);
      }
    };

    reader.onerror = () => {
      console.error('Failed to read audio file.');
      toast({
        variant: 'destructive',
        title: 'Erro de Leitura de Arquivo',
        description:
          'Não foi possível ler o arquivo de áudio selecionado. Tente novamente.',
      });
      setLoading(false);
    };
  };

  const handleClose = (isOpen: boolean) => {
    if (!isOpen) {
      setAudioFile(null);
      setLoading(false);
    }
    onOpenChange(isOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BotIcon className="w-5 h-5 text-primary" />
            Gerar Ata com Gravação
          </DialogTitle>
          <DialogDescription>
            Faça o upload do arquivo de áudio da reunião sobre a tarefa: "
            {task?.name}". A IA irá transcrever, resumir e criar uma nova tarefa acionável no Logbook.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="audio-upload">
              Arquivo de Áudio (.mp3, .wav, etc.)
            </Label>
            <Input
              id="audio-upload"
              type="file"
              accept="audio/*"
              onChange={handleFileChange}
              disabled={loading}
            />
            {audioFile && (
              <p className="text-sm text-muted-foreground">
                Arquivo selecionado: {audioFile.name}
              </p>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => handleClose(false)}
            disabled={loading}
          >
            Cancelar
          </Button>
          <Button onClick={handleGenerate} disabled={!audioFile || loading}>
            {loading ? (
              <Loader2 className="mr-2 animate-spin" />
            ) : (
              <Upload className="mr-2" />
            )}
            {loading ? 'Gerando...' : 'Gerar Tarefa'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
