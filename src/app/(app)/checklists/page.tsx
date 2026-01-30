'use client';

import { PageHeader } from '@/components/page-header';
import { ChecklistView } from './_components/checklist-view';
import { checklists, disciplines } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function ChecklistsPage() {
  return (
    <>
      <PageHeader title="Checklists" navId="checklists">
        <div className="flex items-center gap-2">
            <Button variant="outline">
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar Disciplina
            </Button>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar Apontamento
            </Button>
        </div>
      </PageHeader>
      <ChecklistView initialChecklists={checklists} disciplines={disciplines} />
    </>
  );
}
