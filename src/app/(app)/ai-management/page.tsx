'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlusCircle } from 'lucide-react';
import { aiIntegrations as initialIntegrations } from '@/lib/data';
import type { AIIntegration, AIIntegrationStatus } from '@/lib/types';
import { AIIntegrationsTable } from './_components/ai-integrations-table';
import { EditAIIntegrationDialog } from './_components/edit-ai-integration-dialog';
import { AIOrchestratorCard } from './_components/ai-orchestrator-card';
import { useToast } from '@/hooks/use-toast';
import { AICuratorCard } from './_components/ai-curator-card';
import { EngineeringExtractorCard } from './_components/engineering-extractor-card';

export default function AImanagementPage() {
  const [integrations, setIntegrations] = React.useState<AIIntegration[]>(initialIntegrations);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [selectedIntegration, setSelectedIntegration] = React.useState<AIIntegration | null>(null);
  const { toast } = useToast();

  // Load state from localStorage on initial render
  React.useEffect(() => {
    try {
      const storedIntegrations = localStorage.getItem('aiIntegrationsData');
      if (storedIntegrations) {
        setIntegrations(JSON.parse(storedIntegrations));
      }
    } catch (e) {
      console.error("Failed to load AI integrations from localStorage", e);
    }
  }, []);

  // Save state to localStorage whenever it changes
  React.useEffect(() => {
    try {
      localStorage.setItem('aiIntegrationsData', JSON.stringify(integrations));
    } catch (e) {
      console.error("Failed to save AI integrations to localStorage", e);
    }
  }, [integrations]);


  const handleOpenDialog = (integration: AIIntegration | null = null) => {
    setSelectedIntegration(integration);
    setIsDialogOpen(true);
  };

  const handleSaveIntegration = (integration: AIIntegration) => {
    setIntegrations(prev => {
      const exists = prev.some(i => i.id === integration.id);
      if (exists) {
        return prev.map(i => (i.id === integration.id ? integration : i));
      }
      return [...prev, integration];
    });
  };
  
  const handleStatusChange = (id: string, status: AIIntegrationStatus) => {
    setIntegrations(prev =>
      prev.map(i => (i.id === id ? { ...i, status } : i))
    );
  };

  const handleDeleteIntegration = (id: string) => {
    setIntegrations(prev => prev.filter(i => i.id !== id));
    toast({
        title: 'Assistente Removido',
        description: 'O assistente de IA foi removido com sucesso.',
    });
  };

  return (
    <>
      <PageHeader title="Configurações do Assistente" navId="ai-management">
        <Button onClick={() => handleOpenDialog()}>
          <PlusCircle className="mr-2" />
          Adicionar Assistente
        </Button>
      </PageHeader>
      
      <div className="space-y-8">
        <EngineeringExtractorCard />
        <AICuratorCard />
        <AIOrchestratorCard />
        
        <Card>
          <CardHeader>
            <CardTitle>Assistentes de IA e Conexões</CardTitle>
            <CardDescription>
              Gerencie as conexões com as Inteligências Artificiais que auxiliam nas tarefas do dia a dia, como o Secretário de Reuniões ou o Analista de Projetos.
            </CardDescription>
          </CardHeader>
          <CardContent>
              <AIIntegrationsTable 
                  integrations={integrations}
                  onEdit={handleOpenDialog}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDeleteIntegration}
              />
          </CardContent>
        </Card>
      </div>

      <EditAIIntegrationDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        integration={selectedIntegration}
        onSave={handleSaveIntegration}
      />
    </>
  );
}
