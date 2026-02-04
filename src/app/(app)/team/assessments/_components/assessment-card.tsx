'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { AssessmentTestType } from '@/lib/types';
import { ArrowRight, CheckCircle, Pencil } from 'lucide-react';

interface AssessmentCardProps {
  test: {
    id: string;
    title: AssessmentTestType;
    description: string;
  };
  status: 'Pendente' | 'Em Andamento' | 'Concluído';
  onViewResults: () => void;
}

export function AssessmentCard({ test, status, onViewResults }: AssessmentCardProps) {
  const getStatusVariant = () => {
    switch (status) {
      case 'Concluído': return 'secondary';
      case 'Em Andamento': return 'default';
      default: return 'outline';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'Concluído': return <CheckCircle className="w-4 h-4 mr-2" />;
      case 'Em Andamento': return <Pencil className="w-4 h-4 mr-2" />;
      default: return null;
    }
  };

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start">
            <CardTitle>{test.title}</CardTitle>
            <Badge variant={getStatusVariant()} className="flex items-center">
                {getStatusIcon()}
                {status}
            </Badge>
        </div>
        <CardDescription>{test.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow" />
      <CardFooter>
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
      </CardFooter>
    </Card>
  );
}
