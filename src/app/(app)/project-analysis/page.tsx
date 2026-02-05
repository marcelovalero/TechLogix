'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Layers, Upload, File, X, Bot, Loader2, FileWarning, RotateCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { analyzeProjectCompatibility, ProjectCompatibilityInput } from '@/ai/flows/project-compatibility-flow';
import type { CompatibilityAnalysisResult, AnalysisConflict } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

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

export default function ProjectAnalysisPage() {
  const { toast } = useToast();
  const [projectName, setProjectName] = React.useState('');
  const [files, setFiles] = React.useState<Record<string, File | null>>({});
  const [result, setResult] = React.useState<CompatibilityAnalysisResult | null>(null);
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

      const analysisResult = await analyzeProjectCompatibility(input);
      setResult(analysisResult);
      toast({ title: 'Análise Concluída!', description: `${analysisResult.conflicts.length} conflitos foram encontrados.` });
    } catch (error) {
      console.error('Analysis failed:', error);
      toast({ variant: 'destructive', title: 'Erro na Análise', description: 'Não foi possível processar os arquivos. Tente novamente.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setProjectName('');
    setFiles({});
    setResult(null);
    setIsLoading(false);
  }

  if (result) {
    return (
        <>
          <PageHeader title={`Resultados da Revisão: ${result.projectId}`} navId="project-analysis">
            <Button onClick={handleReset} variant="outline">
                <RotateCw className="mr-2"/> Nova Análise
            </Button>
          </PageHeader>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><FileWarning /> Painel de Divergências</CardTitle>
              <CardDescription>Lista de conflitos e inconsistências identificados pela IA entre as disciplinas do projeto.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">ID</TableHead>
                      <TableHead>Disciplinas</TableHead>
                      <TableHead>Descrição do Conflito</TableHead>
                      <TableHead>Gravidade</TableHead>
                      <TableHead className="text-right">Ação</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {result.conflicts.map((conflict) => (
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
        </>
    );
  }

  return (
    <>
      <PageHeader title="Revisor de Pranchas e PDFs" navId="project-analysis" />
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
            {isLoading ? 'O Revisor está conferindo as medidas e buscando conflitos...' : 'Iniciar Compatibilização'}
          </Button>
        </CardFooter>
      </Card>
    </>
  );
}
