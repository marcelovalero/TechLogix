'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Copy, Check, Bot } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface StrategicAdvisorCardProps {
  content: string;
}

export function StrategicAdvisorCard({ content }: StrategicAdvisorCardProps) {
  const { toast } = useToast();
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setIsCopied(true);
    toast({ title: 'Análise Copiada!', description: 'Você pode colar este conteúdo em um e-mail interno.' });
    setTimeout(() => setIsCopied(false), 2500);
  };

  return (
    <Card className="border-amber-500/50 bg-amber-950/20 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-amber-400">
          <Bot /> Análise Estratégica da IA (Uso Interno)
        </CardTitle>
        <CardDescription className="text-amber-400/70">
          Esta análise contém insights, riscos e oportunidades identificados pela IA e é visível apenas para gestores.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="whitespace-pre-wrap text-sm text-foreground/90 p-4 bg-background/30 rounded-md max-h-60 overflow-y-auto">
          {content}
        </div>
        <Button onClick={handleCopy} size="sm" variant="outline" className="mt-4 gap-2">
          {isCopied ? <Check className="text-green-500" /> : <Copy />}
          {isCopied ? 'Copiado!' : 'Copiar para E-mail Interno'}
        </Button>
      </CardContent>
    </Card>
  );
}
