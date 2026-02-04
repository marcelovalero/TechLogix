'use client';

import * as React from 'react';
import type { CommercialProposal } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface ProposalCardProps {
  proposal: CommercialProposal;
}

export function ProposalCard({ proposal }: ProposalCardProps) {
    const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{proposal.projectName}</CardTitle>
        <CardDescription>{proposal.client}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-xl font-bold text-primary">{formatCurrency(proposal.value)}</p>
      </CardContent>
       <CardFooter>
        <Button variant="outline" size="sm" className="w-full">Ver Detalhes</Button>
      </CardFooter>
    </Card>
  );
}
