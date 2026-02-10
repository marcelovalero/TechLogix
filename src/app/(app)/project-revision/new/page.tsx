'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Bot, Loader2, RotateCw, Layers } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { extractStructuralElements, EngineeringExtractorOutput } from '@/ai/flows/engineering-extractor-flow';
import type { AIIntegration } from '@/lib/types';
import { storageService } from '@/services/storageService';
import { IssueRefinerCard } from './_components/issue-refiner';

export default function NewRevisionPage() {
  const { toast } = useToast();
  const [file, setFile] = React.useState<File | null>(null);
  const [response, setResponse] = React.useState<EngineeringExtractorOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== 'application/pdf') {
        toast({
          variant: 'destructive',
          title: 'Arquivo inválido',
          description: 'Por favor, selecione um arquivo PDF.',
        });
        return;
      }
      setFile(selectedFile);
      setResponse(null);
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      toast({
        variant: 'destructive',
        title: 'Arquivo necessário',
        description: 'Por favor, selecione um arquivo PDF para analisar.',
      });
      return;
    }
    
    setIsLoading(true);
    setResponse(null);
    
    try {
      let apiKey: string | undefined;
      const storedIntegrations = storageService.get<AIIntegration[]>('aiIntegrationsData');
      const integrations: AIIntegration[] = storedIntegrations || [];
      
      const geminiConnector = integrations.find(i => i.status === 'Ativa' && i.name.toLowerCase().includes('processador'));

      if (!geminiConnector) {
         toast({
            variant: 'destructive',
            title: 'IA não configurada',
            description: 'Nenhum conector de IA com Gemini está ativo. Ative um no Ecossistema de IAs.',
         });
         setIsLoading(false);
         return;
      }
      apiKey = geminiConnector.config?.apiKey;

      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const pdfDataUri = reader.result as string;
        try {
            const result = await extractStructuralElements({ pdfDataUri, apiKey });
            setResponse(result);
            toast({
              title: 'Análise Estrutural Concluída!',
              description: `Foram extraídos ${result.elements.length} elementos e ${result.slabs.length} lajes.`,
            });
        } catch (error) {
            console.error('Error extracting structural elements:', error);
            toast({
                variant: 'destructive',
                title: 'Erro na Extração',
                description: 'Não foi possível extrair os dados. Verifique o arquivo e a configuração da IA.',
            });
        } finally {
            setIsLoading(false);
        }
      };
      reader.onerror = () => {
        toast({ variant: 'destructive', title: 'Erro de Leitura', description: 'Não foi possível ler o arquivo selecionado.' });
        setIsLoading(false);
      }

    } catch (error) {
      console.error('Error preparing for extraction:', error);
      toast({
        variant: 'destructive',
        title: 'Erro de Preparação',
        description: 'Ocorreu um erro antes de iniciar a extração.',
      });
      setIsLoading(false);
    }
  };
  
  const handleReset = () => {
    setFile(null);
    setResponse(null);
    if(fileInputRef.current) fileInputRef.current.value = "";
  }

  return (
    <>
      <PageHeader title="Análise de Projetos e Compatibilização" navId="project-revision" />
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="text-primary"/> Analista de Projetos Estruturais (Via PDF)
            </CardTitle>
            <CardDescription>
              Faça o upload de um projeto estrutural em PDF para que a IA extraia vigas, lajes, suas coordenadas e identifique possíveis inconsistências.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="pdf-upload">Arquivo do Projeto Estrutural (.pdf)</Label>
                <Input
                  id="pdf-upload"
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileChange}
                  ref={fileInputRef}
                  disabled={isLoading}
                />
                {file && <p className="text-sm text-muted-foreground">Arquivo selecionado: {file.name}</p>}
            </div>
            {response && (
                <div className="p-4 bg-secondary/50 rounded-md border border-border/50">
                    <h4 className="font-semibold mb-2">Dados Estruturais Extraídos (JSON):</h4>
                    <pre className="text-xs text-muted-foreground whitespace-pre-wrap max-h-96 overflow-auto">
                        {JSON.stringify(response, null, 2)}
                    </pre>
                </div>
            )}
          </CardContent>
          <CardFooter className="gap-2">
             <Button onClick={handleAnalyze} disabled={isLoading || !file}>
              {isLoading ? (
                <Loader2 className="mr-2 animate-spin" />
              ) : (
                <Bot className="mr-2" />
              )}
              {isLoading ? 'Analisando PDF...' : 'Analisar Projeto'}
            </Button>
            <Button variant="outline" onClick={handleReset} disabled={isLoading}>
                <RotateCw className="mr-2" />
                Nova Análise
            </Button>
          </CardFooter>
        </Card>
        
        <IssueRefinerCard />
      </div>
    </>
  );
}
