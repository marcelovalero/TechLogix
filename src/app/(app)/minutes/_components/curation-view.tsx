'use client';

import { useState, useEffect, useMemo, useRef, ChangeEvent } from 'react';
import Image from 'next/image';
import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';
import { toast } from 'sonner';
import type { MeetingProcessingResult, SuggestedTask, Task, Ata, PerformanceClimateAnalysis } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { FileText, ListTodo, RotateCcw, Save, AlertTriangle, Paperclip, X, CheckCircle, Gavel, Loader2, FileQuestion, Sparkles, Trash2, ChevronLeft, Flame, FileSignature } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { createTaskFromSuggestion } from '@/lib/meeting-utils';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { HelperTooltip } from '@/components/ui/helper-tooltip';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Progress } from '@/components/ui/progress';
import { storageService } from '@/services/storageService';
import { meetingService } from '@/services/meetingService';


type CuratedTask = SuggestedTask & { tempId: string; localImageUrl?: string };

interface CurationViewProps {
  result?: MeetingProcessingResult;
  ataToEdit?: Ata;
  meetingId?: string; // For live updates
  onSaveAta: (ata: Ata) => void;
  onSaveTask: (task: Task) => void;
  onReset: () => void;
}

const BackButton = ({ label = "Voltar para a lista de atas", onBack }: {label?: string, onBack: () => void}) => {
  return (
    <Button 
      variant="ghost" 
      size="sm" 
      onClick={onBack}
      className="flex items-center gap-1 text-muted-foreground hover:text-foreground -ml-2 mb-4"
    >
      <ChevronLeft size={18} />
      <span className="text-sm font-medium">{label}</span>
    </Button>
  );
}

export function CurationView({ result, ataToEdit, meetingId, onSaveAta, onSaveTask, onReset }: CurationViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeTaskUploadId, setActiveTaskUploadId] = useState<string | null>(null);

  const [originalText, setOriginalText] = useState('');
  const [editedMarkdown, setEditedMarkdown] = useState('');
  const [tasksToCure, setTasksToCure] = useState<CuratedTask[]>([]);
  const [warnings, setWarnings] = useState<string[] | null>(null);
  const [projectImpacts, setProjectImpacts] = useState<string[] | null>(null);
  const [performanceClimate, setPerformanceClimate] = useState<PerformanceClimateAnalysis | null>(null);
  const [isProcessing, setIsProcessing] = useState(!!meetingId);
  
  // Effect for non-live initial state
  useEffect(() => {
    if (!meetingId) {
      const markdown = ataToEdit?.contentOfficial || result?.ata_markdown || '';
      const tasks = ataToEdit?.suggestedTasks || result?.suggested_tasks || [];
      const warningsList = result?.warnings || null;
      const impactsList = result?.projectImpacts || null;
      const climate = result?.performanceClimateAnalysis || null;
      
      setEditedMarkdown(markdown);
      const tasksWithIds = tasks.map(t => ({ ...t, tempId: uuidv4() }));
      setTasksToCure(tasksWithIds);
      setWarnings(warningsList);
      setProjectImpacts(impactsList);
      setPerformanceClimate(climate);
      setIsProcessing(false);

      if (markdown) {
        setOriginalText("o pe de rito esta baixo, né? vamo verificar. ficou definido que a viga de ferro precisa ser revista. o chafte tb... ta ok? o marcelo valero fica de ver isso, ele entrega a revisão ate sexta. \n\n" + markdown.substring(0, 150) + "\n\n ...e ai ele falou dos ferraços, tipo, que a gente precisa validar aquilo. conforme projeto.");
      } else {
        setOriginalText("Transcrição bruta da reunião apareceria aqui para comparação...");
      }
    }
  }, [meetingId, ataToEdit, result]);

  // Effect for live updates from localStorage
  useEffect(() => {
    if (!meetingId) return;

    const draftKey = `draft-ata-${meetingId}`;

    const handleStorageUpdate = (event?: StorageEvent) => {
        if (event && event.key !== `berton_${draftKey}`) return;
        
        const draftRaw = storageService.get<any>(draftKey);
        if (!draftRaw) return;

        try {
            const data = draftRaw;
            const markdown = data.markdown || '';
            setEditedMarkdown(markdown);
            
            if (markdown && !originalText) {
                 setOriginalText("o pe de rito esta baixo, né? vamo verificar. ficou definido que a viga de ferro precisa ser revista. o chafte tb... ta ok? o marcelo valero fica de ver isso, ele entrega a revisão ate sexta. \n\n" + markdown.substring(0, 150) + "\n\n ...e ai ele falou dos ferraços, tipo, que a gente precisa validar aquilo. conforme projeto.");
            }

            if(data.tasks) {
              setTasksToCure(currentTasks => {
                  const currentIds = new Set(currentTasks.map(t => t.tempId));
                  const newTasks = (data.tasks || []).filter((t: CuratedTask) => !currentIds.has(t.tempId));
                  return [...currentTasks, ...newTasks];
              });
            }

            if(data.warnings) {
              setWarnings(data.warnings);
            }

            if(data.projectImpacts) {
              setProjectImpacts(data.projectImpacts);
            }
            
            if(data.performanceClimateAnalysis) {
              setPerformanceClimate(data.performanceClimateAnalysis);
            }

            const newProcessingStatus = data.status !== 'completed';
            if (isProcessing && !newProcessingStatus) {
                toast.success("Análise de IA concluída!");
            }
            setIsProcessing(newProcessingStatus);

        } catch (e) {
            console.error("Failed to parse live draft", e);
        }
    };

    handleStorageUpdate(); // Initial load

    window.addEventListener('storage', handleStorageUpdate);

    return () => {
        window.removeEventListener('storage', handleStorageUpdate);
    };
  }, [meetingId, isProcessing, originalText]);
  
  const minutesData = useMemo(() => ({
      titulo: ataToEdit?.subject || (result?.ata_markdown ? result.ata_markdown.substring(0, 30) + '...' : 'Nova Ata'),
      data: ataToEdit?.date ? new Date(ataToEdit.date).toLocaleDateString('pt-BR') : new Date().toLocaleDateString('pt-BR'),
      projeto: ataToEdit?.project || "Projeto a definir",
  }), [ataToEdit, result]);

  const handlePublish = () => {
    const tasksToCreate = tasksToCure;

    if (tasksToCreate.length === 0 && !editedMarkdown.trim()) {
      toast.error('Nada para publicar', { description: 'Edite a ata ou aprove tarefas para continuar.' });
      return;
    }
    
    const initialTasks = result?.suggested_tasks || ataToEdit?.suggestedTasks || [];
    
    const strategicParts = [];
    if (performanceClimate) {
        strategicParts.push(`### Termômetro da Reunião\n- **Índice de Tensão:** ${performanceClimate.tensionIndex}/10\n- **Postura Geral:** ${performanceClimate.stanceAnalysis}\n- **Pontos de Atrito:** ${performanceClimate.frictionPoints.join(', ')}\n- **Risco Subjetivo:** ${performanceClimate.subjectiveRiskAlert || 'Nenhum'}`);
    }
    if (warnings && warnings.length > 0) {
        strategicParts.push(`### Alertas e Divergências\n${warnings.map(w => `- ${w}`).join('\n')}`);
    }
    if (projectImpacts && projectImpacts.length > 0) {
        strategicParts.push(`### Impactos em Projeto\n${projectImpacts.map(i => `- ${i}`).join('\n')}`);
    }
    const contentStrategic = strategicParts.join('\n\n');
    
    const newAta: Ata = {
        id: ataToEdit?.id || meetingId || `ATA-AI-${uuidv4().substring(0, 8)}`,
        date: ataToEdit?.date || format(new Date(), 'yyyy-MM-dd'),
        project: ataToEdit?.project || "Reunião Processada por IA",
        discipline: ataToEdit?.discipline || ['IA Gerado'],
        subject: ataToEdit?.subject || `Ata da Reunião - Processada em ${format(new Date(), 'dd/MM/yyyy')}`,
        contentOfficial: editedMarkdown,
        contentStrategic: contentStrategic,
        hasStrategicAnalysis: contentStrategic.length > 0,
        responsibles: [...new Set(tasksToCure.map(t => t.assignee))],
        status: 'Concluído',
        isGenerated: true,
        suggestedTasks: initialTasks,
    };
    onSaveAta(newAta);
    
    meetingService.approveSuggestedTasks(newAta.project, newAta.id, tasksToCreate);

    toast.success("Publicado com Sucesso!", {
        description: `A ata da reunião foi salva e ${tasksToCreate.length} tarefa(s) foram criadas no Logbook.` 
    });

    onReset();
  };
  
  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && activeTaskUploadId) {
      if (!file.type.startsWith('image/')) {
        toast.error('Arquivo inválido', { description: 'Por favor, selecione um arquivo de imagem.' });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageUrl = reader.result as string;
        setTasksToCure(prev => prev.map(t => t.tempId === activeTaskUploadId ? { ...t, localImageUrl: imageUrl } : t));
      };
      reader.readAsDataURL(file);
    }
    setActiveTaskUploadId(null);
     if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  
  const triggerFileInput = (taskId: string) => {
    setActiveTaskUploadId(taskId);
    fileInputRef.current?.click();
  };

  const removeImage = (taskId: string) => {
     setTasksToCure(prev => prev.map(t => t.tempId === taskId ? { ...t, localImageUrl: undefined } : t));
  }

  const deleteTask = (taskId: string) => {
    setTasksToCure(prev => prev.filter(t => t.tempId !== taskId));
  }

  return (
    <>
      <input
        id="image-upload-curation"
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="hidden"
        ref={fileInputRef}
      />
      <div className="space-y-2">
        <BackButton onBack={onReset} label="Voltar para a lista de atas" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Processo de Governança
              </span>
              <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20 text-[10px]">
                CURADORIA EM ANDAMENTO
              </Badge>
            </div>
            <h1 className="text-2xl font-bold text-foreground">
              Revisão de Ata: {minutesData.titulo}
            </h1>
            <p className="text-sm text-muted-foreground italic">
              Data da Reunião: {minutesData.data} • Obra: {minutesData.projeto}
            </p>
          </div>

          <div className="flex items-center gap-3">
             <span className="text-xs text-muted-foreground text-right hidden lg:block">
               As alterações são salvas <br/> automaticamente no Logbook.
             </span>
          </div>
        </div>
      </div>
      
      <Separator className="my-6" />

      <div className="space-y-6">
        {isProcessing && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-card border border-primary/20 text-sm text-primary">
            <Loader2 className="animate-spin" />
            IA processando o restante da reunião...
            <HelperTooltip content="Você já pode começar a revisar os primeiros pontos. O sistema continuará adicionando o restante da reunião automaticamente conforme o vídeo é processado." />
          </div>
        )}
        {performanceClimate && (
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Flame className="text-primary"/> Termômetro da Reunião
                    </CardTitle>
                    <CardDescription>Análise comportamental e de riscos identificada pela IA.</CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-x-6 gap-y-4">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label>Índice de Tensão (1-10)</Label>
                             <div className="flex items-center gap-2">
                                <Progress value={performanceClimate.tensionIndex * 10} className="w-full h-3" />
                                <span className="font-bold text-lg">{performanceClimate.tensionIndex}</span>
                             </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Análise de Postura Geral</Label>
                            <p className="text-sm font-medium p-3 bg-secondary/80 rounded-md border border-border/50">{performanceClimate.stanceAnalysis}</p>
                        </div>
                        {performanceClimate.subjectiveRiskAlert && (
                            <Alert variant="destructive">
                                <AlertTriangle className="h-4 w-4" />
                                <AlertTitle>Alerta de Risco Subjetivo</AlertTitle>
                                <AlertDescription>{performanceClimate.subjectiveRiskAlert}</AlertDescription>
                            </Alert>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label>Principais Pontos de Atrito (Disciplinas/Pessoas)</Label>
                        <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground bg-secondary/30 p-4 rounded-md border border-border/50">
                            {performanceClimate.frictionPoints.map((point, index) => (
                                <li key={index}>{point}</li>
                            ))}
                        </ul>
                    </div>
                </CardContent>
            </Card>
        )}
        {warnings && warnings.length > 0 && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Atenção: Divergência Detectada!</AlertTitle>
            <AlertDescription>
              <ul className="list-disc pl-5 space-y-1">
                {warnings.map((warning, index) => (
                  <li key={index}>{warning}</li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
        )}
        {projectImpacts && projectImpacts.length > 0 && (
          <Alert variant="default" className="border-primary/50">
            <FileSignature className="h-4 w-4 text-primary" />
            <AlertTitle className="text-primary">Impactos em Projeto Identificados</AlertTitle>
            <AlertDescription>
              <ul className="list-disc pl-5 space-y-1">
                {projectImpacts.map((impact, index) => (
                  <li key={index}>{impact}</li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="opacity-80">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2 text-muted-foreground">
                <FileText size={16} /> Transcrição Bruta (Original)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground h-[250px] overflow-y-auto whitespace-pre-wrap p-3 bg-secondary/30 rounded-md border border-border/50">
                {originalText}
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/40">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2 text-primary">
                <Sparkles size={16} /> Ata Sugerida pela IA (Editável)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea 
                value={editedMarkdown} 
                onChange={(e) => setEditedMarkdown(e.target.value)} 
                className="h-[250px] font-sans leading-relaxed focus-visible:ring-primary"
                placeholder="A IA processará o texto aqui..."
              />
            </CardContent>
          </Card>
        </div>

        <Card className="border-amber-500/30 bg-amber-500/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-500">
              <ListTodo /> Tarefas Identificadas na Ata (Confirmar para Logbook)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
            {tasksToCure.length > 0 ? tasksToCure.map((task) => (
              <div key={task.tempId} className="flex items-start gap-3 rounded-md border bg-card p-4">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    {task.is_final_decision && (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Gavel className="h-4 w-4 text-primary" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Decisão Confirmada (Martelo Batido)</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}
                    {task.pending_conclusion && (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <FileQuestion className="h-4 w-4 text-yellow-500" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Tópico Pendente: Necessita discussão futura.</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}
                    <h4 className="font-semibold">{task.title}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{task.description}</p>
                  <div className="text-xs space-x-4 mt-2">
                    <span><span className="font-semibold">Responsável:</span> {task.assignee}</span>
                    <span><span className="font-semibold">Prioridade:</span> <Badge variant="outline" className="ml-1">{task.priority}</Badge></span>
                  </div>
                  {task.localImageUrl ? (
                      <div className="relative w-full h-32 mt-2 border rounded-md">
                        <Image src={task.localImageUrl} alt="Preview" layout="fill" objectFit="contain" className="rounded-md" />
                        <Button variant="destructive" size="icon" className="absolute top-1 right-1 h-6 w-6 z-10" onClick={() => removeImage(task.tempId)}>
                          <X className="h-4 w-4" />
                        </Button>
                    </div>
                  ) : (
                    <Button variant="outline" size="sm" className="mt-2" onClick={() => triggerFileInput(task.tempId)}>
                      <Paperclip className="mr-2" /> Anexar Evidência
                    </Button>
                  )}
                </div>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive flex-shrink-0" onClick={() => deleteTask(task.tempId)}>
                    <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            )) : !isProcessing && (
              <div className="text-center text-muted-foreground pt-16 flex flex-col items-center">
                  <h3 className="font-semibold text-lg">Nenhuma Tarefa Sugerida</h3>
                  <p className="text-sm">A IA não identificou itens de ação claros nesta reunião.</p>
              </div>
            )}
          </CardContent>
        </Card>
        
        <Card>
            <CardFooter className="justify-between items-center p-4">
              <div className="flex-1 text-xs text-muted-foreground">
                <p>💡 <strong>Dica:</strong> Você pode editar a ata e remover tarefas antes de finalizar o processo.</p>
              </div>
              <div className="flex gap-2">
                <Button onClick={handlePublish}>
                    <Save className="mr-2" /> Salvar Ata e Criar Tarefas
                </Button>
              </div>
            </CardFooter>
        </Card>
      </div>
    </>
  );
}
