'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { ChecklistView } from './_components/checklist-view';
import { checklists as initialChecklists, disciplines as initialDisciplines } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ListChecks, PlusCircle, Upload, HardHat, Layers } from 'lucide-react';
import type { Checklist, DisciplineInfo, ChecklistItemStatus } from '@/lib/types';
import { EditDisciplineDialog } from './_components/edit-discipline-dialog';
import { EditChecklistDialog } from './_components/edit-checklist-dialog';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { storageService } from '@/services/storageService';
import { WorkChecklistManager } from './_components/work-checklist-manager';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";


export default function ChecklistsPage() {
  const { toast } = useToast();
  const [checklists, setChecklists] = React.useState<Checklist[]>(initialChecklists);
  const [disciplines, setDisciplines] = React.useState<DisciplineInfo[]>(initialDisciplines);

  const [isDisciplineDialogOpen, setIsDisciplineDialogOpen] = React.useState(false);
  const [isChecklistDialogOpen, setIsChecklistDialogOpen] = React.useState(false);

  // Load state from localStorage on initial render
  React.useEffect(() => {
    const storedChecklists = storageService.get<Checklist[]>('checklistsData');
    if (storedChecklists) {
      setChecklists(storedChecklists);
    }
    const storedDisciplines = storageService.get<DisciplineInfo[]>('disciplinesData');
    if (storedDisciplines) {
      setDisciplines(storedDisciplines);
    }
  }, []);

  // Save state to localStorage whenever it changes
  React.useEffect(() => {
    storageService.save('checklistsData', checklists);
  }, [checklists]);

  React.useEffect(() => {
    storageService.save('disciplinesData', disciplines);
  }, [disciplines]);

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

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && (file.name.endsWith('.xls') || file.name.endsWith('.xlsx'))) {
        // Here you would typically handle the file upload, e.g., parse it
        // For now, we'll just show a success toast.
        toast({
            title: 'Arquivo Carregado',
            description: `O arquivo "${file.name}" foi carregado. A importação de dados ainda não foi implementada.`
        })
    } else {
        toast({
            variant: 'destructive',
            title: 'Arquivo Inválido',
            description: 'Por favor, selecione um arquivo .xls ou .xlsx.'
        })
    }
  };


  return (
    <>
      <PageHeader title="Checklists" navId="internal-procedures" />
      
      <Tabs defaultValue="projects" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="projects">
            <Layers className="mr-2"/>
            Checklists de Projetos (Escritório)
          </TabsTrigger>
          <TabsTrigger value="fvs">
            <HardHat className="mr-2"/>
            Checklists de Obra (FVS)
          </TabsTrigger>
        </TabsList>
        <TabsContent value="projects" className="mt-6 space-y-4">
          <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsDisciplineDialogOpen(true)}>
                  <ListChecks className="mr-2 h-4 w-4" />
                  Adicionar Disciplina
              </Button>
              <Button onClick={() => setIsChecklistDialogOpen(true)}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Adicionar Item de Projeto
              </Button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <ChecklistView 
                    checklists={checklists} 
                    disciplines={disciplines}
                    onStatusChange={handleStatusChange}
                />
            </div>
            <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle>Importar Checklists de Projeto</CardTitle>
                        <CardDescription>
                            Importe uma lista de checklists a partir de um arquivo Excel (.xls, .xlsx).
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col items-center justify-center space-y-4 rounded-lg border-2 border-dashed border-border p-8 text-center">
                            <Upload className="h-12 w-12 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">Arraste e solte seu arquivo aqui ou clique para selecionar.</p>
                            <Input 
                                id="file-upload" 
                                type="file" 
                                className="sr-only" 
                                accept=".xls,.xlsx"
                                onChange={handleFileUpload}
                            />
                            <Button asChild variant="outline">
                                <label htmlFor="file-upload">Selecionar Arquivo</label>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="fvs" className="mt-6">
          <WorkChecklistManager projectId="dummy-project-id" />
        </TabsContent>
      </Tabs>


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
