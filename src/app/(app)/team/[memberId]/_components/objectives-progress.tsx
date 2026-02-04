'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { Objective } from '@/lib/types';
import { Target, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface ObjectivesProgressProps {
  data: Objective[];
  showActions: boolean;
}

export function ObjectivesProgress({ data, showActions }: ObjectivesProgressProps) {
  const { toast } = useToast();
  
  const handleComment = () => {
    toast({
      title: "Feedback Enviado",
      description: "Seu comentário foi enviado para seu gestor.",
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Objetivos e Resultados-Chave (Trimestre)</CardTitle>
        <CardDescription>Metas definidas para o ciclo atual e o progresso em cada uma delas.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {data.map((objective, index) => (
          <div key={index}>
            <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              {objective.title}
            </h4>
            <div className="space-y-4 pl-7">
              {objective.keyResults.map((kr, krIndex) => (
                <div key={krIndex}>
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm text-muted-foreground">{kr.description}</p>
                    <span className="text-sm font-semibold text-primary">{kr.progress}%</span>
                  </div>
                  <Progress value={kr.progress} className="h-2" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
       {showActions && (
        <CardFooter>
          <Button variant="outline" onClick={handleComment}>
            <MessageSquare className="mr-2" />
            Comentar sobre os Objetivos
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
