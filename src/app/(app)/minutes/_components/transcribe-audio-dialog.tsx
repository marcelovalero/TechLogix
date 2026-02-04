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
import type { ScheduleTask, AIIntegration } from '@/lib/types';
import { GenerateMinutesOutput, generateMinutesFromAudio } from '@/ai/flows/generate-minutes-from-audio-flow';
import { BotIcon } from '@/components/icons/bot-icon';
import { Loader2, Upload, Info } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export type TranscriptionResult = GenerateMinutesOutput;

interface TranscribeAudioDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task: ScheduleTask | null;
  onTranscriptionComplete: (result: TranscriptionResult, meetingTopic: string) => void;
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
  const [meetingTopic, setMeetingTopic] = React.useState('');

  React.useEffect(() => {
    if (task) {
      setMeetingTopic(task.name);
    } else if(open) { // Reset topic only when opening and no task is passed
      setMeetingTopic('');
    }
  }, [task, open]);


  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('audio/') && !file.type.startsWith('video/')) {
        toast({
            variant: 'destructive',
            title: 'Arquivo Inválido',
            description: 'Por favor, selecione um arquivo de áudio ou vídeo.',
        });
        return;
      }
      setAudioFile(file);
    }
  };

  const handleGenerate = async () => {
    if (!meetingTopic || !audioFile) {
        toast({
            variant: 'destructive',
            title: 'Campos Obrigatórios',
            description: 'Por favor, forneça um tópico para a reunião e selecione um arquivo de mídia.',
        });
        return;
    }

    let apiKey: string | undefined;
    try {
      const storedIntegrations = localStorage.getItem('aiIntegrationsData');
      const integrations: AIIntegration[] = storedIntegrations ? JSON.parse(storedIntegrations) : [];
      const transcriptionIntegration = integrations.find(i => i.name === 'Genkit Transcription');

      if (!transcriptionIntegration || transcriptionIntegration.status !== 'Ativa') {
        toast({
          variant: 'destructive',
          title: 'IA não configurada',
          description: 'O serviço de transcrição não está ativo. Por favor, ative-o no Ecossistema de IAs.',
        });
        return;
      }
      apiKey = transcriptionIntegration.config?.apiKey;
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

        const resultData = await generateMinutesFromAudio({
          taskName: meetingTopic,
          audioDataUri: base64Audio,
          apiKey,
        });

        onTranscriptionComplete(resultData, meetingTopic);
      } catch (error: any) {
        console.error('Failed to generate minutes:', error);
        let description = 'Não foi possível gerar a ata a partir do áudio. Tente novamente.';
        // Check for rate limit error (often a 429 status)
        if (error.message && error.message.includes('429')) {
          description = 'Limite de cota da API atingido. Por favor, aguarde 1 minuto antes de tentar novamente.';
        }
        toast({
            variant: 'destructive',
            title: 'Erro na Transcrição',
            description,
          });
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
          'Não foi possível ler o arquivo de mídia selecionado. Tente novamente.',
      });
      setLoading(false);
    };
  };

  const handleClose = (isOpen: boolean) => {
    if (!isOpen) {
      setAudioFile(null);
      setLoading(false);
      setMeetingTopic('');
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
            Faça o upload do áudio da reunião. A IA irá transcrever, resumir e criar uma nova ata estruturada.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
            {!task && (
                <div className="space-y-2">
                    <Label htmlFor="meeting-topic">Tópico da Reunião</Label>
                    <Input 
                        id="meeting-topic"
                        value={meetingTopic}
                        onChange={(e) => setMeetingTopic(e.target.value)}
                        placeholder="Ex: Layout das Estações de Trabalho"
                        disabled={loading}
                    />
                </div>
            )}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label htmlFor="audio-upload">
                Arquivo de Mídia (.mp3, .mp4, .wav, etc.)
              </Label>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Suba aqui a gravação do Teams (.mp4 ou .mp3). <br/> A IA Gemini 1.5 Flash processará o conteúdo.</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <Input
              id="audio-upload"
              type="file"
              accept="audio/*,video/*"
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
          <Button onClick={handleGenerate} disabled={!audioFile || !meetingTopic || loading}>
            {loading ? (
              <Loader2 className="mr-2 animate-spin" />
            ) : (
              <Upload className="mr-2" />
            )}
            {loading ? 'A IA da Berton está ouvindo e analisando a reunião...' : 'Gerar Ata'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
