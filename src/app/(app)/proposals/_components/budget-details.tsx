'use client';

import * as React from 'react';
import type { Budget } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Mail } from 'lucide-react';
import { BudgetItemsTable } from './budget-items-table';
import { BudgetSummary } from './budget-summary';
import { BudgetRevisions } from './budget-revisions';
import { GenerateProposalEmailDialog } from './generate-proposal-email-dialog';

interface BudgetDetailsProps {
  budget: Budget;
}

export function BudgetDetails({ budget }: BudgetDetailsProps) {
  const [isEmailDialogOpen, setIsEmailDialogOpen] = React.useState(false);

  return (
    <>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>{budget.projectName}</CardTitle>
                <CardDescription>
                  {budget.projectType} - Versão: {budget.version}
                </CardDescription>
              </div>
              <Button onClick={() => setIsEmailDialogOpen(true)}>
                <Mail className="mr-2" />
                Enviar Proposta
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="font-semibold text-muted-foreground">Cliente</p>
                <p>{budget.clients.join(', ')}</p>
              </div>
              <div>
                <p className="font-semibold text-muted-foreground">Responsável Técnico</p>
                <p>{budget.responsibleOffice}</p>
              </div>
              <div>
                <p className="font-semibold text-muted-foreground">Arquiteto(a)</p>
                <p>{budget.architect}</p>
              </div>
              <div>
                <p className="font-semibold text-muted-foreground">Endereço</p>
                <p>{budget.address}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="items">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="items">Itens do Orçamento</TabsTrigger>
            <TabsTrigger value="summary">Resumo Financeiro</TabsTrigger>
            <TabsTrigger value="revisions">Revisões & Histórico</TabsTrigger>
          </TabsList>
          <TabsContent value="items">
              <Card>
                  <CardContent className="pt-6">
                      <BudgetItemsTable items={budget.items} />
                  </CardContent>
              </Card>
          </TabsContent>
          <TabsContent value="summary">
              <Card>
                  <CardContent className="pt-6">
                      <BudgetSummary budget={budget} />
                  </CardContent>
              </Card>
          </TabsContent>
          <TabsContent value="revisions">
              <Card>
                 <CardContent className="pt-6">
                    <BudgetRevisions budget={budget} />
                 </CardContent>
              </Card>
          </TabsContent>
        </Tabs>
      </div>
      <GenerateProposalEmailDialog
        open={isEmailDialogOpen}
        onOpenChange={setIsEmailDialogOpen}
        budget={budget}
      />
    </>
  );
}
