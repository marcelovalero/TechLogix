'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/ui/card';
import { budgets as initialBudgets } from '@/lib/data';
import type { Budget } from '@/lib/types';
import { BudgetsList } from './_components/budgets-list';
import { BudgetDetails } from './_components/budget-details';
import { BudgetSummary } from './_components/budget-summary';
import { BudgetItemsTable } from './_components/budget-items-table';
import { BudgetRevisions } from './_components/budget-revisions';
import { Button } from '@/components/ui/button';
import { FilePlus, Mail } from 'lucide-react';
import { GenerateProposalEmailDialog } from './_components/generate-proposal-email-dialog';

export default function ProposalsPage() {
  const [budgets, setBudgets] = React.useState<Budget[]>(initialBudgets);
  const [selectedBudget, setSelectedBudget] = React.useState<Budget | null>(budgets[0] || null);
  const [isEmailDialogOpen, setIsEmailDialogOpen] = React.useState(false);

  // Load from localStorage
  React.useEffect(() => {
    try {
      const storedBudgets = localStorage.getItem('budgetsData');
      if (storedBudgets) {
        const parsedBudgets = JSON.parse(storedBudgets);
        setBudgets(parsedBudgets);
        if (!selectedBudget && parsedBudgets.length > 0) {
            setSelectedBudget(parsedBudgets[0]);
        }
      }
    } catch (e) {
      console.error("Failed to load budgets from localStorage", e);
    }
  }, []);

  // Save to localStorage
  React.useEffect(() => {
    try {
      localStorage.setItem('budgetsData', JSON.stringify(budgets));
    } catch (e) {
      console.error("Failed to save budgets to localStorage", e);
    }
  }, [budgets]);
  
  return (
    <>
      <PageHeader title="Orçamentos" navId="planning">
        <Button>
          <FilePlus className="mr-2" />
          Novo Orçamento
        </Button>
      </PageHeader>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
        <div className="lg:col-span-3">
            <BudgetsList 
                budgets={budgets} 
                selectedBudget={selectedBudget}
                onSelectBudget={setSelectedBudget}
            />
        </div>
        <div className="lg:col-span-9 space-y-6">
            {selectedBudget ? (
                <>
                  <Card>
                    <div className="flex items-center justify-between p-4 border-b">
                        <h2 className="text-xl font-bold">{selectedBudget.projectName}</h2>
                        <Button variant="outline" onClick={() => setIsEmailDialogOpen(true)}>
                            <Mail className="mr-2"/>
                            Enviar Proposta
                        </Button>
                    </div>
                    <div className="grid grid-cols-1 xl:grid-cols-3">
                        <div className="col-span-2 p-6 border-r">
                           <BudgetDetails budget={selectedBudget} />
                        </div>
                         <div className="col-span-1 p-6">
                            <BudgetRevisions revisions={selectedBudget.revisions || []} />
                        </div>
                    </div>
                  </Card>
                  <BudgetSummary budget={selectedBudget} />
                  <BudgetItemsTable items={selectedBudget.items || []} />
                </>
            ) : (
                <Card className="h-full flex items-center justify-center">
                    <p className="text-muted-foreground">Selecione um orçamento para ver os detalhes.</p>
                </Card>
            )}
        </div>
      </div>

      <GenerateProposalEmailDialog 
        open={isEmailDialogOpen}
        onOpenChange={setIsEmailDialogOpen}
        budget={selectedBudget}
      />
    </>
  );
}
