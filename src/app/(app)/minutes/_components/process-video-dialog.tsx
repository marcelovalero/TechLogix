'use client';

import * as React from 'react';
import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';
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
import type { AIIntegration, Ata } from '@/lib/types';
import { processMeetingVideo } from '@/ai/flows/meeting-processor-flow';
import { BotIcon } from '@/components/icons/bot-icon';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Loader2, Upload } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useFirebaseApp } from '@/firebase/provider';
import { getStorage, ref, uploadBytesResumable } from 'firebase/storage';
import { Progress } from '@/components/ui/progress';
import { HelperTooltip } from '@/components/ui/helper-tooltip';


interface ProcessVideoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProcessVideoDialog({
  open,
  onOpenChange,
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

  const handleGenerate = async () => {
    if (!mediaFile && !transcript.trim()) {
        toast.error('Nenhum Conteúdo para Analisar', { description: 'Por favor, forneça um arquivo de mídia ou cole uma transcrição.' });
        return;
    }

    let apiKey: string | undefined;
    try {
      const storedIntegrations = localStorage.getItem('aiIntegrationsData');
      const integrations: AIIntegration[] = storedIntegrations ? JSON.parse(storedIntegrations) : [];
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
    
    const processFlow = (videoUrl?: string) => {
        toast.info('Processamento iniciado', {
            description: 'Você será notificado quando a análise da reunião estiver pronta.'
        });
        handleClose(true); // Close the dialog immediately

        localStorage.setItem('analysis_status', JSON.stringify({
            status: 'processing',
            meetingTitle: mediaFile?.name || 'reunião via transcrição'
        }));
        window.dispatchEvent(new Event('storage'));

        // Simulate background processing
        setTimeout(async () => {
            try {
                const resultData = await processMeetingVideo({
                    videoUri: videoUrl,
                    transcript: transcript.trim() || undefined,
                    apiKey,
                });
                
                const newAta: Ata = {
                    id: `ATA-AI-${uuidv4().substring(0, 8)}`,
                    date: format(new Date(), 'yyyy-MM-dd'),
                    project: "Reunião Processada por IA",
                    discipline: ['IA Gerado'],
                    subject: `Ata da Reunião: ${mediaFile?.name || 'via transcrição'}`,
                    summary: resultData.ata_markdown,
                    responsibles: [...new Set(resultData.suggested_tasks.map(t => t.assignee))],
                    status: 'Pendente',
                    isGenerated: true,
                    suggestedTasks: resultData.suggested_tasks,
                };

                const atasRaw = localStorage.getItem('atasData');
                const atas: Ata[] = atasRaw ? JSON.parse(atasRaw) : [];
                const updatedAtas = [newAta, ...atas];
                localStorage.setItem('atasData', JSON.stringify(updatedAtas));

                localStorage.setItem('analysis_status', JSON.stringify({
                    status: 'completed',
                    meetingTitle: newAta.subject,
                    meetingId: newAta.id,
                }));
                window.dispatchEvent(new Event('storage'));

            } catch (error: any) {
                console.error('Failed to generate minutes:', error);
                let description = 'Não foi possível gerar a ata. Tente novamente.';
                if (error.message && error.message.includes('429')) {
                    description = 'Limite de cota da API atingido. Por favor, aguarde 1 minuto antes de tentar novamente.';
                }
                localStorage.setItem('analysis_status', JSON.stringify({ status: 'error', message: description }));
                window.dispatchEvent(new Event('storage'));
            }
        }, 10000); // Simulate 10 seconds of processing
    };


    if (mediaFile) {
        setLoading(true);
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
                toast.error('Erro de Upload', { description: 'Não foi possível enviar o arquivo. Verifique sua conexão e a configuração de CORS do bucket.' });
                setLoading(false);
                setUploadProgress(null);
            },
            async () => {
                const { bucket, fullPath } = uploadTask.snapshot.ref;
                const gsUri = `gs://${bucket}/${fullPath}`;
                processFlow(gsUri);
            }
        );
    } else {
        processFlow();
    }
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
            Faça o upload de um vídeo ou áudio. Para otimizar, processaremos apenas o áudio. Você pode adicionar uma transcrição de apoio para maior precisão.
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
                <div className="space-y-1 pt-2">
                    <div className="flex items-center gap-2">
                      <p className="text-sm text-muted-foreground">Enviando arquivo...</p>
                       <HelperTooltip content="Você pode continuar trabalhando em outras abas. O Berton te avisará assim que a IA terminar de organizar a ata e as tarefas." />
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
    
