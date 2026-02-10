'use client';

import { useState, useEffect } from 'react';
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
import { storageService } from '@/services/storageService';

export default function ProposalsPage() {
  const [budgets, setBudgets] = useState<Budget[]>(initialBudgets);
  const [selectedBudget, setSelectedBudget] = useState<Budget | null>(budgets[0] || null);
  const [isEmailDialogOpen, setIsEmailDialogOpen] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const storedBudgets = storageService.get<Budget[]>('budgetsData');
    if (storedBudgets) {
      const parsedBudgets = storedBudgets;
      setBudgets(parsedBudgets);
      if (!selectedBudget && parsedBudgets.length > 0) {
          setSelectedBudget(parsedBudgets[0]);
      }
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    storageService.save('budgetsData', budgets);
  }, [budgets]);
  
  return (
    <>
      <PageHeader title="Orçamentos" navId="planning">
        <Button>
          <FilePlus size={18} className="mr-2" />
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
                        <Button onClick={() => setIsEmailDialogOpen(true)}>
                            <Mail size={18} className="mr-2"/>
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
