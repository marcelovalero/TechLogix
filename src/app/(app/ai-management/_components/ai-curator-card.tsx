'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Bot, Loader2, Sparkles } from 'lucide-react';
import { getAIToolSuggestions } from '@/ai/flows/ai-curator-flow';
import type { AIIntegration } from '@/lib/types';
import { storageService } from '@/services/storageService';

export function AICuratorCard() {
  const { toast } = useToast();
  const [query, setQuery] = React.useState('');
  const [response, setResponse] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSuggest = async () => {
    if (!query.trim()) {
      toast({
        variant: 'destructive',
        title: 'Tópico necessário',
        description: 'Por favor, descreva o tipo de ferramenta de IA que você está procurando.',
      });
      return;
    }
    
    setIsLoading(true);
    setResponse('');
    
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

      const result = await getAIToolSuggestions({ topic: query, apiKey });
      setResponse(result.response);
    } catch (error) {
      console.error('Error fetching AI tool suggestions:', error);
      toast({
        variant: 'destructive',
        title: 'Erro na Curadoria',
        description: 'Não foi possível obter sugestões. Verifique a configuração da IA e tente novamente.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="text-primary" />
          Curador de Ferramentas do Assistente
        </CardTitle>
        <CardDescription>
          Peça uma sugestão e o assistente irá pesquisar e ranquear ferramentas por categoria.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="ai-query">Que tipo de ferramenta de IA você procura?</Label>
          <Textarea
            id="ai-query"
            placeholder="Ex: Transcrição de áudio para atas de reunião, visão computacional para segurança em obra, análise de dados de cronograma..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-24"
          />
        </div>
        <Button onClick={handleSuggest} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 animate-spin" />
          ) : (
            <Sparkles className="mr-2" />
          )}
          {isLoading ? 'Analisando...' : 'Sugerir Ferramentas'}
        </Button>
        {response && (
            <div className="p-4 bg-secondary/50 rounded-md border border-border/50">
                <h4 className="font-semibold mb-2">Sugestões da IA:</h4>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{response}</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
