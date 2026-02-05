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
import { BotIcon } from '@/components/icons/bot-icon';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Loader2, Upload, Info } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Textarea } from '@/components/ui/textarea';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useFirebaseApp } from '@/firebase/provider';
import { getStorage, ref, uploadBytesResumable } from 'firebase/storage';
import { Progress } from '@/components/ui/progress';
import { HelperTooltip } from '@/components/ui/helper-tooltip';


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
  const app = useFirebaseApp();
  const [loading, setLoading] = React.useState(false);
  const [mediaFile, setMediaFile] = React.useState<File | null>(null);
  const [transcript, setTranscript] = React.useState('');
  const [isTranscriptOpen, setIsTranscriptOpen] = React.useState(false);
  const [uploadProgress, setUploadProgress] = React.useState<number | null>(null);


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
    if (!mediaFile && !transcript.trim()) {
        toast({
            variant: 'destructive',
            title: 'Nenhum Conteúdo para Analisar',
            description: 'Por favor, forneça um arquivo de mídia ou cole uma transcrição.',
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
    
    const processFlow = async (videoUrl?: string) => {
        try {
            const resultData = await processMeetingVideo({
                videoUri: videoUrl,
                transcript: transcript.trim() || undefined,
                apiKey,
            });
            onProcessingComplete(resultData);
        } catch (error: any) {
            console.error('Failed to generate minutes:', error);
            let description = 'Não foi possível gerar a ata. Tente novamente.';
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
            setUploadProgress(null);
        }
    };

    if (mediaFile) {
        const storage = getStorage(app);
        storage.maxUploadRetryTime = 600000; // 10 minutes timeout for uploads
        const storageRef = ref(storage, `meetings/${Date.now()}_${mediaFile.name}`);
        const uploadTask = uploadBytesResumable(storageRef, mediaFile);

        uploadTask.on('state_changed',
            (snapshot) => {
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                setUploadProgress(progress);
            },
            (error) => {
                console.error('Upload failed:', error);
                toast({ variant: 'destructive', title: 'Erro de Upload', description: 'Não foi possível enviar o arquivo. Verifique sua conexão e a configuração de CORS do bucket.' });
                setLoading(false);
                setUploadProgress(null);
            },
            async () => {
                const { bucket, fullPath } = uploadTask.snapshot.ref;
                const gsUri = `gs://${bucket}/${fullPath}`;
                toast({ title: 'Upload Concluído', description: 'Analisando o conteúdo com a IA... Isso pode levar alguns minutos.'});
                await processFlow(gsUri);
            }
        );
    } else {
        await processFlow();
    }
  };

  const handleClose = (isOpen: boolean) => {
    if (!isOpen) {
      setMediaFile(null);
      setTranscript('');
      setIsTranscriptOpen(false);
      setLoading(false);
      setUploadProgress(null);
    }
    onOpenChange(isOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BotIcon className="w-5 h-5 text-primary" />
            Analisar Reunião com IA
          </DialogTitle>
          <DialogDescription>
            Forneça um vídeo, áudio ou transcrição. A IA irá gerar uma ata e um plano de ação para sua curadoria.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label htmlFor="media-upload">
                Arquivo de Mídia (Opcional se a transcrição for fornecida)
              </Label>
               <HelperTooltip 
                content="O vídeo é enviado de forma segura para o Firebase. Se o upload demorar, verifique sua conexão. O limite é de 5h."
                side="top"
              />
            </div>
            <Input
              id="media-upload"
              type="file"
              accept="audio/*,video/*"
              onChange={handleFileChange}
              disabled={loading}
            />
            {mediaFile && !uploadProgress && (
              <p className="text-sm text-muted-foreground">
                Arquivo selecionado: {mediaFile.name}
              </p>
            )}
             {uploadProgress !== null && (
                <div className="space-y-1 pt-2">
                    <p className="text-sm text-muted-foreground">Enviando arquivo...</p>
                    <Progress value={uploadProgress} className="w-full" />
                </div>
            )}
          </div>

           <Collapsible open={isTranscriptOpen} onOpenChange={setIsTranscriptOpen}>
            <div className="flex justify-between items-center">
                 <CollapsibleTrigger asChild>
                    <Button variant="link" className="p-0 text-sm text-muted-foreground">
                        {isTranscriptOpen ? <ChevronUp className="mr-2"/> : <ChevronDown className="mr-2"/>}
                        Colar Transcrição de Apoio (Opcional)
                    </Button>
                </CollapsibleTrigger>
                <p className="text-xs text-muted-foreground">Forneça mídia ou transcrição</p>
            </div>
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
          <Button onClick={handleGenerate} disabled={(!mediaFile && !transcript.trim()) || loading}>
            {loading ? (
              <Loader2 className="mr-2 animate-spin" />
            ) : (
              <Upload className="mr-2" />
            )}
            {loading ? (uploadProgress !== null ? 'Enviando...' : 'Analisando...') : 'Analisar Reunião'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
    