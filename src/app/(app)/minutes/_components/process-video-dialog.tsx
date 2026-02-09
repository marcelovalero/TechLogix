'use client';

import * as React from 'react';
import { v4 as uuidv4 } from 'uuid';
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
import { toast } from "sonner";
import type { AIIntegration } from '@/lib/types';
import { processMeetingVideo } from '@/ai/flows/meeting-processor-flow';
import { BotIcon } from '@/components/icons/bot-icon';
import { ChevronDown, ChevronUp, Upload as UploadIcon } from 'lucide-react';
import { Loader2, Upload } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useFirebaseApp } from '@/firebase/provider';
import { getStorage, ref, uploadBytesResumable } from 'firebase/storage';
import { Progress } from '@/components/ui/progress';
import { HelperTooltip } from '@/components/ui/helper-tooltip';
import { extractAudioFromVideo } from '@/lib/audio-utils';
import { storageService } from '@/services/storageService';
import { AtaComplianceBadge } from './ata-compliance-badge';


interface ProcessVideoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAnalysisStart: (meetingId: string) => void;
}

export function ProcessVideoDialog({
  open,
  onOpenChange,
  onAnalysisStart,
}: ProcessVideoDialogProps) {
  const app = useFirebaseApp();
  const [loading, setLoading] = React.useState(false);
  const [mediaFile, setMediaFile] = React.useState<File | null>(null);
  const [transcript, setTranscript] = React.useState('');
  const [isTranscriptOpen, setIsTranscriptOpen] = React.useState(false);
  const [uploadProgress, setUploadProgress] = React.useState<number | null>(null);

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


  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('audio/') && !file.type.startsWith('video/')) {
        toast.error('Arquivo Inválido', { description: 'Por favor, selecione um arquivo de áudio ou vídeo.'});
        return;
      }
      setMediaFile(file);
    }
  };

  const handleTranscriptFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type.startsWith('text/') || file.name.endsWith('.txt') || file.name.endsWith('.md')) {
        try {
            const text = await file.text();
            setTranscript(text);
            if(!isTranscriptOpen) setIsTranscriptOpen(true);
            toast.success('Arquivo de transcrição carregado.');
        } catch (error) {
            console.error("Error reading text file:", error);
            toast.error('Erro ao ler o arquivo', { description: 'Não foi possível ler o conteúdo do arquivo de texto.'});
        }
    } else {
        toast.warning('Formato não suportado', { description: 'Não é possível ler o conteúdo de arquivos .doc ou .docx diretamente. Por favor, copie e cole o texto ou use um arquivo .txt.' });
    }
  };

  const handleGenerate = async () => {
    if (!mediaFile && !transcript.trim()) {
        toast.error('Nenhum Conteúdo para Analisar', { description: 'Por favor, forneça um arquivo de mídia ou cole uma transcrição.' });
        return;
    }
    
    if ((navigator as any).connection?.saveData) {
        toast.warning('Modo de Economia de Dados Ativado', {
            description: 'Seu navegador está com a economia de dados ativada. Isso pode interferir em uploads longos. Considere desativar se encontrar problemas.',
            duration: 8000,
        });
    }

    let apiKey: string | undefined;
    try {
      const storedIntegrations = storageService.get<AIIntegration[]>('aiIntegrationsData');
      const integrations: AIIntegration[] = storedIntegrations || [];
      const geminiConnector = integrations.find(i => i.status === 'Ativa' && i.config?.model?.includes('gemini'));

      if (!geminiConnector) {
         toast.error('IA não configurada', { description: 'Nenhum conector de IA com Gemini está ativo. Ative um no Ecossistema de IAs.' });
         return;
      }
      apiKey = geminiConnector.config?.apiKey;
    } catch (e) {
      console.error("Could not verify AI integration status:", e);
      toast.error('Erro de Configuração', { description: 'Não foi possível verificar a configuração da IA. Contate o suporte.' });
      return;
    }
    
    setLoading(true);

    const processInBackend = (gsUri?: string, originalFileName?: string) => {
        const meetingId = `draft-ai-${uuidv4()}`;
        const meetingTitle = originalFileName || 'Reunião via Transcrição';
        
        onAnalysisStart(meetingId);
        handleClose(true);

        setTimeout(async () => {
            storageService.save('analysis_status', { meetingId, meetingTitle, status: 'processing' });
            window.dispatchEvent(new Event('storage'));

            try {
                const fullResult = await processMeetingVideo({
                    videoUri: gsUri,
                    transcript: transcript.trim() || undefined,
                    apiKey,
                });
                
                storageService.save(`draft-ata-${meetingId}`, { ...fullResult, status: 'completed' });
                storageService.save('analysis_status', { meetingId, meetingTitle, status: 'completed' });
                window.dispatchEvent(new Event('storage'));

            } catch (error: any) {
                console.error('Failed to generate minutes:', error);
                let description;
                if (error.message && error.message.includes('429')) { // Rate limit
                    description = 'Limite de cota da API atingido. Por favor, aguarde 1 minuto antes de tentar novamente.';
                } else if (error.message && error.message.toLowerCase().includes('timeout')) { // Timeout
                    description = 'O processamento está levando mais tempo que o comum. Avisaremos você no sino de notificações assim que terminar.';
                } else { // Generic error
                    description = 'Não foi possível gerar a ata. Verifique o console para mais detalhes.';
                }
                storageService.save('analysis_status', { meetingId, meetingTitle, status: 'error', message: description });
                window.dispatchEvent(new Event('storage'));
            }
        }, 500);
    };

    if (mediaFile) {
        try {
            let mediaBlob: Blob = mediaFile;
            let fileName = mediaFile.name;

            if (mediaFile.type.startsWith('video/')) {
                toast.info("Otimizando áudio para processamento rápido...");
                mediaBlob = await extractAudioFromVideo(mediaFile);
                fileName = `${mediaFile.name.split('.').slice(0, -1).join('.')}.wav`;
            }
            
            const storage = getStorage(app);
            storage.maxUploadRetryTime = 600000;
            const storageRef = ref(storage, `meetings/${Date.now()}_${fileName}`);
            const uploadTask = uploadBytesResumable(storageRef, mediaBlob);

            uploadTask.on('state_changed',
                (snapshot) => {
                    const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                    setUploadProgress(progress);
                    console.log(`Upload is ${progress}% done. ${snapshot.bytesTransferred} of ${snapshot.totalBytes} transferred.`);
                },
                (error) => {
                    console.error('Upload failed:', error);
                    let errorMessage;
                    if (error.code === 'storage/retry-limit-exceeded') {
                        errorMessage = 'Sua conexão oscilou. Vamos tentar enviar este trecho novamente. O processo continuará em segundo plano.'
                    } else {
                        errorMessage = 'Não foi possível enviar o arquivo. Verifique sua conexão e a configuração de CORS do bucket.';
                    }
                    toast.error('Erro de Upload', { description: errorMessage, duration: 8000 });
                    setLoading(false);
                    setUploadProgress(null);
                },
                async () => {
                    const { bucket, fullPath } = uploadTask.snapshot.ref;
                    const gsUri = `gs://${bucket}/${fullPath}`;
                    processInBackend(gsUri, mediaFile.name);
                }
            );
        } catch (err) {
            console.error("Erro ao processar arquivo de mídia:", err);
            toast.error("Erro ao Processar Mídia", { description: "Não foi possível extrair o áudio do arquivo. Ele pode estar corrompido ou em um formato incompatível." });
            setLoading(false);
        }

    } else { // Transcript-only flow
        processInBackend(undefined, undefined);
    }
  };


  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BotIcon className="w-5 h-5 text-primary" />
            Analisar Reunião com o Assistente
          </DialogTitle>
          <DialogDescription>
            Faça o upload de um vídeo ou áudio. Para otimizar, o assistente processará apenas o áudio. Você pode adicionar uma transcrição para maior precisão.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label htmlFor="media-upload">
                Arquivo de Mídia (Vídeo ou Áudio)
              </Label>
               <HelperTooltip 
                content="Extraímos apenas o áudio para garantir um processamento ultra-rápido. Você poderá adicionar imagens manualmente na próxima tela."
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
                <div className="space-y-2 pt-2">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <p className="text-sm text-muted-foreground">Enviando arquivo...</p>
                            <HelperTooltip content="Você pode continuar trabalhando em outras abas. O Berton te avisará assim que a IA terminar de organizar a ata e as tarefas." />
                        </div>
                        <p className="text-sm font-mono text-muted-foreground">{Math.round(uploadProgress)}%</p>
                    </div>
                    <Progress value={uploadProgress} className="w-full" />
                </div>
            )}
          </div>

           <Collapsible open={isTranscriptOpen} onOpenChange={setIsTranscriptOpen}>
            <div className="flex justify-between items-center">
                 <CollapsibleTrigger asChild>
                    <Button variant="link" className="p-0 text-sm text-muted-foreground">
                        {isTranscriptOpen ? <ChevronUp className="mr-2"/> : <ChevronDown className="mr-2"/>}
                        Colar ou carregar transcrição (Opcional)
                    </Button>
                </CollapsibleTrigger>
                <p className="text-xs text-muted-foreground">Forneça mídia ou transcrição</p>
            </div>
            <CollapsibleContent className="space-y-4 mt-2">
                 <Textarea
                    placeholder="Cole aqui a transcrição gerada pelo Microsoft Teams ou outra ferramenta para melhorar a precisão..."
                    value={transcript}
                    onChange={(e) => setTranscript(e.target.value)}
                    className="h-32"
                    disabled={loading}
                />
                 <AtaComplianceBadge rawText={transcript} />
                 <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="flex-grow border-t"></div>
                    <span>OU</span>
                    <div className="flex-grow border-t"></div>
                </div>
                <Input
                    id="transcript-upload"
                    type="file"
                    accept=".txt,text/plain,.md,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={handleTranscriptFileChange}
                    className="hidden"
                    disabled={loading}
                />
                <Button variant="outline" className="w-full" asChild>
                    <Label htmlFor="transcript-upload" className="cursor-pointer">
                        <UploadIcon className="mr-2" />
                        Carregar arquivo de transcrição (.txt, .docx, etc.)
                    </Label>
                </Button>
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
            {loading ? (uploadProgress !== null ? 'Enviando...' : 'Organizando os tópicos da reunião...') : 'Analisar com o Assistente'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
