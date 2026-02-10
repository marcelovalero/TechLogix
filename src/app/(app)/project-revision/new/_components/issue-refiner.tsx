'use client';
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, Send, File, X, Bot, FileWarning } from 'lucide-react';
import { refineIssue } from '@/ai/flows/issue-refiner-flow';
import type { RefineIssueOutput } from '@/lib/zod-schemas';
import Image from 'next/image';
import { Label } from '@/components/ui/label';

export function IssueRefinerCard() {
  const { toast } = useToast();
  const [input, setInput] = React.useState("");
  const [image, setImage] = React.useState<string | null>(null);
  const [refined, setRefined] = React.useState<RefineIssueOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  
  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAIRefine = async () => {
    if (isLoading) return; // Impede cliques duplos

    if (!input.trim()) {
      toast({ variant: 'destructive', title: 'Entrada necessária', description: 'Por favor, descreva o problema a ser refinado.' });
      return;
    }

    if (input.trim().length < 20) {
      toast({ variant: 'destructive', title: 'Texto muito curto', description: 'Por favor, forneça mais detalhes para uma análise técnica precisa.' });
      return;
    }

    setIsLoading(true);
    setRefined(null);
    try {
      const response = await refineIssue({
        rawInput: input,
        imageAttachment: image || undefined,
      });
      setRefined(response);
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Erro da IA', description: 'Não foi possível refinar o apontamento. Tente novamente.' });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSendToPlatform = () => {
    toast({
        title: 'Funcionalidade em Desenvolvimento',
        description: 'A integração com Construflow/ACC será implementada em uma futura etapa.'
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Bot /> Refinador de Apontamentos (BCF)</CardTitle>
        <CardDescription>
          Transforme uma descrição informal em um apontamento técnico padronizado para plataformas de gestão como Construflow ou ACC.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Input Column */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-muted-foreground">Entrada Bruta de Campo/Projeto</h4>
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ex: O duto de ar tá batendo na viga V102 conforme planta de hidra..."
              className="h-32"
              disabled={isLoading}
            />
            {image ? (
                <div className="relative h-32 w-full border rounded-md">
                   <Image src={image} alt="Preview" layout="fill" objectFit="contain" className="rounded-md" />
                   <Button 
                    variant="destructive" 
                    size="icon" 
                    className="absolute top-2 right-2 h-6 w-6"
                    onClick={() => {
                      setImage(null);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                   >
                     <X className="h-4 w-4" />
                   </Button>
                </div>
            ) : (
                 <input type="file" ref={fileInputRef} onChange={handleImageChange} accept="image/*" id="issue-image" className="hidden" />
            )}
            <div className="flex gap-2 items-center">
                 <Button variant="outline" size="sm" asChild>
                    <label htmlFor="issue-image" className="cursor-pointer">
                        <File className="mr-2" /> Anexar Imagem
                    </label>
                 </Button>
                 <Button onClick={handleAIRefine} disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 animate-spin" /> : <Sparkles className="mr-2" />}
                    {isLoading ? 'Analisando...' : 'Refinar com IA'}
                 </Button>
            </div>
          </div>
          {/* Output Column */}
          <div className="bg-card/50 p-4 rounded-xl border border-border/50">
            <h4 className="text-sm font-semibold text-muted-foreground mb-4">Apontamento Refinado (Padrão BCF)</h4>
            {refined ? (
              <div className="space-y-4">
                 <div>
                    <Label className="text-xs text-muted-foreground">Título</Label>
                    <p className="font-semibold text-primary">{refined.title}</p>
                 </div>
                 <div>
                    <Label className="text-xs text-muted-foreground">Descrição Técnica</Label>
                    <p className="text-sm text-foreground/90">{refined.description}</p>
                 </div>
                 <div className="p-3 bg-secondary/80 rounded-md border">
                    <p className="text-xs font-bold text-primary mb-1">Sugestão Técnica da IA:</p>
                    <p className="text-sm text-muted-foreground italic">{refined.suggestion}</p>
                 </div>
                  <div className="flex justify-between items-center text-xs">
                     <span>Prioridade: <span className="font-bold">{refined.priority}</span></span>
                     <span>Local: <span className="font-bold">{refined.location}</span></span>
                  </div>

                 <Button className="w-full" onClick={handleSendToPlatform}>
                    <Send className="mr-2" /> Enviar para ACC/Construflow
                 </Button>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-center text-muted-foreground text-sm">
                <p>Aguardando análise da IA...</p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
