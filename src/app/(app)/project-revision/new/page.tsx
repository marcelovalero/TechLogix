'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Layers, Upload, File, X, Bot, Loader2, FileWarning, RotateCw, MoreHorizontal, Circle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { analyzeProjectCompatibility, ProjectCompatibilityInput } from '@/ai/flows/project-compatibility-flow';
import type { CompatibilityAnalysisResult, AnalysisConflict, ConflictStatus } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { IssueRefinerCard } from './_components/issue-refiner';

type DisciplineSlot = {
  id: keyof ProjectCompatibilityInput;
  label: string;
  icon: React.ElementType;
};

const disciplineSlots: DisciplineSlot[] = [
  { id: 'architecturePdf', label: 'Arquitetura (Base)', icon: File },
  { id: 'structuralPdf', label: 'Estrutural', icon: File },
  { id: 'plumbingPdf', label: 'Hidrossanitário / Incêndio', icon: File },
  { id: 'electricalPdf', label: 'Elétrica / Ar Condicionado', icon: File },
];

const severityClasses: Record<AnalysisConflict['severity'], string> = {
  'Alta': 'bg-health-danger/20 text-health-danger-foreground border-health-danger/30',
  'Média': 'bg-health-warning/20 text-health-warning-foreground border-health-warning/30',
  'Baixa': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
};

const statusColors: Record<ConflictStatus, string> = {
    'Pendente': 'border-destructive text-destructive',
    'Em Andamento': 'border-yellow-500 text-yellow-500',
    'Concluído': 'border-green-500 text-green-500',
    'Cancelado': 'border-muted-foreground text-muted-foreground',
}

const SummaryDashboard = ({ conflicts }: { conflicts: AnalysisConflict[] }) => {
    if (conflicts.length === 0) return null;

    const pendingCount = conflicts.filter(c => c.status === 'Pendente').length;
    
    const disciplineCounts: Record<string, number> = {};
    conflicts.forEach(conflict => {
        if (conflict.status === 'Pendente') {
            conflict.disciplines.forEach(d => {
                disciplineCounts[d] = (disciplineCounts[d] || 0) + 1;
            });
        }
    });

    const bottleneck = Object.entries(disciplineCounts).sort((a, b) => b[1] - a[1])[0];

    return (
        <Card className="mb-6">
            <CardHeader>
                <CardTitle>Resumo Executivo da Análise</CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
                    <p className="text-sm text-destructive font-semibold">Conflitos Pendentes</p>
                    <p className="text-4xl font-bold">{pendingCount}</p>
                </div>
                 <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                    <p className="text-sm text-yellow-500 font-semibold">Principal Gargalo</p>
                    <p className="text-2xl font-bold">{bottleneck ? bottleneck[0] : 'N/A'}</p>
                    <p className="text-xs text-muted-foreground">{bottleneck ? `${bottleneck[1]} pendências` : ''}</p>
                </div>
                 <div className="p-4 rounded-lg bg-secondary">
                    <p className="text-sm text-muted-foreground font-semibold">Itens Urgentes (Em Andamento)</p>
                     <p className="text-4xl font-bold">{conflicts.filter(c => c.status === 'Em Andamento').length}</p>
                </div>
            </CardContent>
        </Card>
    );
};


export default function NewRevisionPage() {
  const { toast } = useToast();
  const [projectName, setProjectName] = React.useState('');
  const [files, setFiles] = React.useState<Record<string, File | null>>({});
  const [analysisResult, setAnalysisResult] = React.useState<CompatibilityAnalysisResult | null>(null);
  const [conflicts, setConflicts] = React.useState<AnalysisConflict[]>([]);
  const [activeDisciplineFilter, setActiveDisciplineFilter] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);


  const handleFileChange = (id: string, file: File | null) => {
    setFiles(prev => ({ ...prev, [id]: file }));
  };

  const fileToDataURL = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleAnalyze = async () => {
    if (!projectName.trim()) {
      toast({ variant: 'destructive', title: 'Nome do Projeto é obrigatório.' });
      return;
    }
    const uploadedFiles = Object.values(files).filter(Boolean);
    if (uploadedFiles.length < 2) {
      toast({ variant: 'destructive', title: 'Arquivos insuficientes', description: 'Por favor, envie pelo menos dois arquivos de disciplina para compatibilização.' });
      return;
    }
    
    setIsLoading(true);
    try {
      const input: ProjectCompatibilityInput = { projectName };
      for (const key in files) {
        if (files[key]) {
          input[key as keyof ProjectCompatibilityInput] = await fileToDataURL(files[key]!);
        }
      }

      const analysisResultData = await analyzeProjectCompatibility(input);
      const conflictsWithStatus = analysisResultData.conflicts.map(c => ({ ...c, status: c.status || 'Pendente' }));
      
      setAnalysisResult({ ...analysisResultData, conflicts: conflictsWithStatus });
      setConflicts(conflictsWithStatus);
      toast({ title: 'Análise Concluída!', description: `${analysisResultData.conflicts.length} conflitos foram encontrados.` });
    } catch (error) {
      console.error('Analysis failed:', error);
      toast({ variant: 'destructive', title: 'Erro na Análise', description: 'Não foi possível processar os arquivos. Tente novamente.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = (conflictId: string, newStatus: ConflictStatus) => {
    setConflicts(prev => prev.map(c => c.id === conflictId ? {...c, status: newStatus} : c));
  };
  
  const handleReset = () => {
    setProjectName('');
    setFiles({});
    setAnalysisResult(null);
    setConflicts([]);
    setIsLoading(false);
    setActiveDisciplineFilter(null);
  };
  
  const filteredConflicts = activeDisciplineFilter
    ? conflicts.filter(c => c.disciplines.includes(activeDisciplineFilter))
    : conflicts;

  const involvedDisciplines = React.useMemo(() => {
    const disciplineSet = new Set<string>();
    conflicts.forEach(c => c.disciplines.forEach(d => disciplineSet.add(d)));
    return Array.from(disciplineSet);
  }, [conflicts]);


  if (analysisResult) {
    return (
        <>
          <PageHeader title={`Compatibilização: ${analysisResult.projectId}`} navId="project-revision">
            <Button onClick={handleReset} variant="outline">
                <RotateCw className="mr-2"/> Nova Análise
            </Button>
          </PageHeader>
          <div className="space-y-6">
            <SummaryDashboard conflicts={conflicts} />
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><FileWarning /> Painel de Divergências</CardTitle>
                <CardDescription>Lista de conflitos e inconsistências identificados pela IA. Altere o status de cada item conforme a resolução avança.</CardDescription>
              </CardHeader>
              <CardContent>
                  <div className="flex gap-2 mb-4 flex-wrap">
                      <Button variant={!activeDisciplineFilter ? 'default' : 'outline'} onClick={() => setActiveDisciplineFilter(null)}>
                          Geral ({conflicts.length})
                      </Button>
                      {involvedDisciplines.map(discipline => (
                          <Button key={discipline} variant={activeDisciplineFilter === discipline ? 'default' : 'outline'} onClick={() => setActiveDisciplineFilter(discipline)}>
                              {discipline} ({conflicts.filter(c => c.disciplines.includes(discipline)).length})
                          </Button>
                      ))}
                  </div>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[100px]">ID</TableHead>
                        <TableHead>Disciplinas</TableHead>
                        <TableHead>Descrição do Conflito</TableHead>
                        <TableHead>Gravidade</TableHead>
                        <TableHead className="w-[200px]">Status</TableHead>
                        <TableHead className="text-right">Ação</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredConflicts.map((conflict) => (
                        <TableRow key={conflict.id}>
                          <TableCell className="font-mono text-xs">{conflict.id}</TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              {conflict.disciplines.map(d => <Badge key={d} variant="secondary">{d}</Badge>)}
                            </div>
                          </TableCell>
                          <TableCell>{conflict.description}</TableCell>
                          <TableCell>
                            <Badge className={cn(severityClasses[conflict.severity])}>
                              {conflict.severity}
                            </Badge>
                          </TableCell>
                          <TableCell>
                              <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                      <Button variant="outline" size="sm" className="w-full justify-between">
                                          <div className="flex items-center gap-2">
                                              <Circle className={cn("h-3 w-3", statusColors[conflict.status])} />
                                              {conflict.status}
                                          </div>
                                          <MoreHorizontal className="h-4 w-4 opacity-50" />
                                      </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent>
                                      {(['Pendente', 'Em Andamento', 'Concluído', 'Cancelado'] as ConflictStatus[]).map(s => (
                                          <DropdownMenuItem key={s} onSelect={() => handleStatusChange(conflict.id, s)}>
                                              <Circle className={cn("mr-2 h-3 w-3", statusColors[s])} />
                                              {s}
                                          </DropdownMenuItem>
                                      ))}
                                  </DropdownMenuContent>
                              </DropdownMenu>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="outline" size="sm" disabled>Gerar RFI</Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
            <IssueRefinerCard />
          </div>
        </>
    );
  }

  return (
    <>
      <PageHeader title="Compatibilização de Projetos" navId="project-revision" />
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Nova Análise de Compatibilização</CardTitle>
            <CardDescription>
              Faça o upload dos arquivos de projeto por disciplina para que a IA identifique conflitos e inconsistências.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="project-name">Nome do Projeto</Label>
              <Input 
                id="project-name" 
                placeholder="Ex: Edifício Horizonte - Bloco A"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {disciplineSlots.map(slot => (
                <div key={slot.id} className="space-y-2">
                  <Label>{slot.label}</Label>
                  {files[slot.id] ? (
                    <div className="flex items-center gap-2 rounded-md border border-input p-2 bg-secondary">
                      <File className="h-5 w-5 text-primary" />
                      <span className="flex-1 text-sm truncate">{files[slot.id]?.name}</span>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-6 w-6" 
                        onClick={() => handleFileChange(slot.id, null)}
                        disabled={isLoading}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <Label htmlFor={slot.id} className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6 text-muted-foreground">
                        <Upload className="w-8 h-8 mb-2" />
                        <p className="text-sm">Clique para enviar PDF</p>
                      </div>
                      <Input id={slot.id} type="file" className="hidden" accept=".pdf" onChange={(e) => handleFileChange(slot.id, e.target.files?.[0] || null)} disabled={isLoading} />
                    </Label>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleAnalyze} disabled={isLoading}>
              {isLoading ? <Loader2 className="mr-2 animate-spin" /> : <Bot className="mr-2" />}
              {isLoading ? 'O Revisor está triangulando as pranchas e cortes...' : 'Iniciar Compatibilização'}
            </Button>
          </CardFooter>
        </Card>
        <IssueRefinerCard />
      </div>
    </>
  );
}
