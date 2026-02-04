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
import type { AIIntegration, MeetingProcessingResult } from '@/lib/types';
import { processMeetingVideo } from '@/ai/flows/meeting-processor-flow';
import { Bot, ChevronDown, ChevronUp } from 'lucide-react';
import { Loader2, Upload, Info } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Textarea } from '@/components/ui/textarea';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

interface ProcessVideoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onProcessingComplete: (result: MeetingProcessingResult) => void;
}

export function ProcessVideoDialog({
  open,
  onOpenChange,
  onProcessingComplete,
}: ProcessVideoDialogProps) {
  const { toast } = useToast();
  const [loading, setLoading] = React.useState(false);
  const [mediaFile, setMediaFile] = React.useState<File | null>(null);
  const [transcript, setTranscript] = React.useState('');
  const [isTranscriptOpen, setIsTranscriptOpen] = React.useState(false);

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
      setMediaFile(file);
    }
  };

  const handleGenerate = async () => {
    if (!mediaFile) {
        toast({
            variant: 'destructive',
            title: 'Campos Obrigatórios',
            description: 'Por favor, selecione um arquivo de mídia.',
        });
        return;
    }

    let apiKey: string | undefined;
    try {
      const storedIntegrations = localStorage.getItem('aiIntegrationsData');
      const integrations: AIIntegration[] = storedIntegrations ? JSON.parse(storedIntegrations) : [];
      const geminiConnector = integrations.find(i => i.status === 'Ativa' && i.config?.model?.includes('gemini'));

      if (!geminiConnector) {
         toast({
            variant: 'destructive',
            title: 'IA não configurada',
            description: 'Nenhum conector de IA com Gemini está ativo. Ative um no Ecossistema de IAs.',
         });
         return;
      }
      apiKey = geminiConnector.config?.apiKey;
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
    reader.readAsDataURL(mediaFile);

    reader.onloadend = async () => {
      try {
        const base64Video = reader.result as string;

        const resultData = await processMeetingVideo({
          videoDataUri: base64Video,
          transcript: transcript || undefined,
          apiKey,
        });

        onProcessingComplete(resultData);
      } catch (error: any) {
        console.error('Failed to generate minutes:', error);
        let description = 'Não foi possível gerar a ata a partir da mídia. Tente novamente.';
        if (error.message && error.message.includes('429')) {
          description = 'Limite de cota da API atingido. Por favor, aguarde 1 minuto antes de tentar novamente.';
        }
        toast({
            variant: 'destructive',
            title: 'Erro no Processamento',
            description,
          });
      } finally {
        setLoading(false);
      }
    };

    reader.onerror = () => {
      console.error('Failed to read media file.');
      toast({
        variant: 'destructive',
        title: 'Erro de Leitura de Arquivo',
        description: 'Não foi possível ler o arquivo de mídia selecionado. Tente novamente.',
      });
      setLoading(false);
    };
  };

  const handleClose = (isOpen: boolean) => {
    if (!isOpen) {
      setMediaFile(null);
      setTranscript('');
      setIsTranscriptOpen(false);
      setLoading(false);
    }
    onOpenChange(isOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-primary" />
            Processar Gravação de Reunião
          </DialogTitle>
          <DialogDescription>
            Faça o upload de um vídeo ou áudio. A IA irá analisar, gerar uma ata e sugerir um plano de ação para sua curadoria.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label htmlFor="media-upload">
                Arquivo de Mídia (.mp4, .mp3, .wav, etc.)
              </Label>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Suba aqui a gravação da reunião. <br/> A IA Gemini 1.5 Flash processará o conteúdo.</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <Input
              id="media-upload"
              type="file"
              accept="audio/*,video/*"
              onChange={handleFileChange}
              disabled={loading}
            />
            {mediaFile && (
              <p className="text-sm text-muted-foreground">
                Arquivo selecionado: {mediaFile.name}
              </p>
            )}
          </div>

           <Collapsible open={isTranscriptOpen} onOpenChange={setIsTranscriptOpen}>
            <CollapsibleTrigger asChild>
                <Button variant="link" className="p-0 text-sm text-muted-foreground">
                    {isTranscriptOpen ? <ChevronUp className="mr-2"/> : <ChevronDown className="mr-2"/>}
                    Colar transcrição do Teams (Opcional)
                </Button>
            </CollapsibleTrigger>
            <CollapsibleContent>
                 <Textarea
                    placeholder="Cole aqui a transcrição gerada pelo Microsoft Teams ou outra ferramenta para melhorar a precisão..."
                    value={transcript}
                    onChange={(e) => setTranscript(e.target.value)}
                    className="mt-2 h-32"
                    disabled={loading}
                />
            </CollapsibleContent>
          </Collapsible>

        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => handleClose(false)}
            disabled={loading}
          >
            Cancelar
          </Button>
          <Button onClick={handleGenerate} disabled={!mediaFile || loading}>
            {loading ? (
              <Loader2 className="mr-2 animate-spin" />
            ) : (
              <Upload className="mr-2" />
            )}
            {loading ? 'A IA está analisando a reunião...' : 'Processar Mídia'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
