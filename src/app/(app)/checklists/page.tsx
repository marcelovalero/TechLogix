'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { ChecklistView } from './_components/checklist-view';
import { checklists as initialChecklists, disciplines as initialDisciplines } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import type { Checklist, DisciplineInfo, ChecklistItemStatus } from '@/lib/types';
import { EditDisciplineDialog } from './_components/edit-discipline-dialog';
import { EditChecklistDialog } from './_components/edit-checklist-dialog';
import { useToast } from '@/hooks/use-toast';

export default function ChecklistsPage() {
  const { toast } = useToast();
  const [checklists, setChecklists] = React.useState<Checklist[]>(initialChecklists);
  const [disciplines, setDisciplines] = React.useState<DisciplineInfo[]>(initialDisciplines);

  const [isDisciplineDialogOpen, setIsDisciplineDialogOpen] = React.useState(false);
  const [isChecklistDialogOpen, setIsChecklistDialogOpen] = React.useState(false);

  const handleSaveDiscipline = (newDiscipline: DisciplineInfo) => {
    setDisciplines(prev => [...prev, newDiscipline]);
  };

  const handleSaveChecklist = (newChecklist: Checklist) => {
    setChecklists(prev => [newChecklist, ...prev]);
     toast({
      title: 'Item de Checklist Adicionado',
      description: `O item "${newChecklist.name}" foi criado com sucesso.`,
    });
  };
  
  const handleStatusChange = (checklistId: string, newStatus: ChecklistItemStatus) => {
    setChecklists(prevChecklists =>
      prevChecklists.map(list => {
        if (list.id === checklistId) {
          return { ...list, status: newStatus };
        }
        return list;
      })
    );
  };


  return (
    <>
      <PageHeader title="Checklists" navId="checklists">
        <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => setIsDisciplineDialogOpen(true)}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar Disciplina
            </Button>
            <Button onClick={() => setIsChecklistDialogOpen(true)}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar Checklist
            </Button>
        </div>
      </PageHeader>
      
      <ChecklistView 
        checklists={checklists} 
        disciplines={disciplines}
        onStatusChange={handleStatusChange} 
      />

      <EditDisciplineDialog
        open={isDisciplineDialogOpen}
        onOpenChange={setIsDisciplineDialogOpen}
        onSave={handleSaveDiscipline}
      />
      
      <EditChecklistDialog
        open={isChecklistDialogOpen}
        onOpenChange={setIsChecklistDialogOpen}
        onSave={handleSaveChecklist}
        disciplines={disciplines}
      />
    </>
  );
}
