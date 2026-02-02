'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import type { Prompt, UserRole } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Copy, Edit, Trash2 } from 'lucide-react';

interface PromptCardProps {
  prompt: Prompt;
  currentUserRole: UserRole;
}

export function PromptCard({ prompt, currentUserRole }: PromptCardProps) {
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.prompt);
    toast({
      title: 'Prompt Copiado!',
      description: 'O conteúdo do prompt foi copiado para a área de transferência.',
    });
  };

  const canManage = currentUserRole === 'Admin' || currentUserRole === 'Gestor de Projetos' || currentUserRole === 'Gestor de Obra';

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>{prompt.title}</CardTitle>
        <CardDescription>{prompt.description}</CardDescription>
        <div className="flex flex-wrap gap-2 pt-2">
            {prompt.tags.map(tag => (
                <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-2">
        <p className="text-xs text-muted-foreground">Autor: {prompt.author}</p>
        <ScrollArea className="h-64 w-full rounded-md border border-border/50 bg-secondary/30 p-4">
          <p className="text-sm font-mono whitespace-pre-wrap">{prompt.prompt}</p>
        </ScrollArea>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <div>
          {canManage && (
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">
                <Edit className="mr-2" /> Editar
              </Button>
              <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                <Trash2 className="mr-2" /> Excluir
              </Button>
            </div>
          )}
        </div>
        <Button onClick={handleCopy}>
          <Copy className="mr-2" /> Copiar Prompt
        </Button>
      </CardFooter>
    </Card>
  );
}
