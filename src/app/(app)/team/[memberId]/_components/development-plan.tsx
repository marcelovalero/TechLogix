'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import type { DevelopmentPoint } from '@/lib/types';
import { CheckCircle, ArrowRightCircle, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface DevelopmentPlanProps {
  data: DevelopmentPoint[];
  showActions: boolean;
}

export function DevelopmentPlan({ data, showActions }: DevelopmentPlanProps) {
  const { toast } = useToast();
  const strengths = data.filter(d => d.type === 'strength');
  const opportunities = data.filter(d => d.type === 'opportunity');

  const handleComment = () => {
    toast({
      title: "Feedback Enviado",
      description: "Seu comentário foi enviado para seu gestor.",
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Plano de Ação e Desenvolvimento</CardTitle>
        <CardDescription>Feedback estruturado com pontos fortes a serem mantidos e oportunidades de melhoria.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h4 className="font-semibold text-lg mb-3 text-green-400">Pontos Fortes</h4>
          <ul className="space-y-2">
            {strengths.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 mt-0.5 text-green-400 flex-shrink-0" />
                <p className="text-muted-foreground">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-lg mb-3 text-yellow-400">Oportunidades de Desenvolvimento</h4>
          <ul className="space-y-2">
            {opportunities.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <ArrowRightCircle className="h-5 w-5 mt-0.5 text-yellow-400 flex-shrink-0" />
                <p className="text-muted-foreground">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
      {showActions && (
        <CardFooter>
          <Button variant="outline" onClick={handleComment}>
            <MessageSquare className="mr-2" />
            Comentar sobre o Plano de Ação
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
