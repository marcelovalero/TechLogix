'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { AssessmentResult, AssessmentTestType } from '@/lib/types';
import { ArrowRight, CheckCircle, RefreshCcw } from 'lucide-react';

interface AssessmentCardProps {
  test: {
    id: string;
    title: AssessmentTestType;
    description: string;
  };
  results: AssessmentResult[];
  isManager: boolean;
  onViewResults: () => void;
  onResetTest: () => void;
}

export function AssessmentCard({ test, results, isManager, onViewResults, onResetTest }: AssessmentCardProps) {
  const latestResult = results.length > 0 ? results[0] : null;
  const status = latestResult ? 'Concluído' : 'Pendente';

  const getStatusVariant = () => {
    switch (status) {
      case 'Concluído': return 'secondary';
      case 'Em Andamento': return 'default';
      default: return 'outline';
    }
  };
  
  const needsResetApproval = latestResult && latestResult.request_reset;


  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start">
            <CardTitle>{test.title}</CardTitle>
            <div className="flex flex-col items-end gap-1">
                <Badge variant={getStatusVariant()} className="flex items-center">
                    {status === 'Concluído' ? <CheckCircle className="w-4 h-4 mr-2" /> : null}
                    {status}
                </Badge>
                {isManager && needsResetApproval && (
                    <Badge variant="destructive" className="flex items-center">
                        <RefreshCcw className="w-3 h-3 mr-1 animate-pulse" />
                        Reset Solicitado
                    </Badge>
                )}
            </div>
        </div>
        <CardDescription>{test.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow" />
      <CardFooter className="flex flex-col gap-2 items-stretch">
        {status === 'Concluído' ? (
          <Button onClick={onViewResults} className="w-full">
            Ver Resultados
            <ArrowRight className="ml-2" />
          </Button>
        ) : (
          <Button asChild className="w-full">
            <Link href={`/team/assessments/${test.id}`}>
              {status === 'Em Andamento' ? 'Continuar Teste' : 'Iniciar Teste'}
              <ArrowRight className="ml-2" />
            </Link>
          </Button>
        )}
        {isManager && status === 'Concluído' && (
            <Button onClick={onResetTest} variant="secondary" className="w-full">
                Solicitar Reavaliação
            </Button>
        )}
      </CardFooter>
    </Card>
  );
}
