'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { budgets } from '@/lib/data';
import type { Budget } from '@/lib/types';
import { BudgetsList } from './_components/budgets-list';
import { BudgetDetails } from './_components/budget-details';
import { PlusCircle, ArrowLeft } from 'lucide-react';

export default function ProposalsPage() {
  const [selectedBudget, setSelectedBudget] = React.useState<Budget | null>(null);

  React.useEffect(() => {
    // Pre-select the first budget for demonstration
    if (budgets.length > 0) {
      setSelectedBudget(budgets[0]);
    }
  }, []);

  return (
    <>
      <PageHeader title="Orçamentos & Custos da Obra" navId="proposals">
        <div className="flex items-center gap-2">
          {selectedBudget && (
             <Button variant="outline" onClick={() => setSelectedBudget(null)}>
              <ArrowLeft className="mr-2"/>
              Voltar para Lista
            </Button>
          )}
          <Button>
            <PlusCircle className="mr-2" />
            Novo Orçamento
          </Button>
        </div>
      </PageHeader>
      
      {selectedBudget ? (
        <BudgetDetails budget={selectedBudget} />
      ) : (
        <BudgetsList budgets={budgets} onSelectBudget={setSelectedBudget} />
      )}
    </>
  );
}
