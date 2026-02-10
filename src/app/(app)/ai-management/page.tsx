'use client';

import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlusCircle, Plug, Waypoints, DollarSign } from 'lucide-react';
import { aiIntegrations as initialIntegrations } from '@/lib/data';
import type { AIIntegration } from '@/lib/types';
import { AIIntegrationsTable } from './_components/ai-integrations-table';
import { EditAIIntegrationDialog } from './_components/edit-ai-integration-dialog';
import { useToast } from '@/hooks/use-toast';
import { storageService } from '@/services/storageService';
import { cn } from '@/lib/utils';
import { AICostsDashboard } from './_components/ai-costs-dashboard';

export default function AImanagementPage() {
  const [integrations, setIntegrations] = useState<AIIntegration[]>(initialIntegrations);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('providers');
  const { toast } = useToast();

  useEffect(() => {
    const storedIntegrations = storageService.get<AIIntegration[]>('aiIntegrationsData');
    if (storedIntegrations) {
      setIntegrations(storedIntegrations);
    }
  }, []);

  useEffect(() => {
    storageService.save('aiIntegrationsData', integrations);
  }, [integrations]);

  const handleOpenDialog = () => {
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

  const handleUpdateConfig = (id: string, newConfig: Partial<AIIntegration['config']>) => {
    setIntegrations(prev =>
      prev.map(i => (i.id === id ? { ...i, config: { ...i.config, ...newConfig }, status: newConfig.apiKey ? 'Ativa' : 'Configurada' } : i))
    );
    toast({
        title: 'Chave Salva',
        description: 'A chave de API foi salva. Teste a conexão para garantir que está funcionando.',
    });
  };
  
  const handleDeleteIntegration = (id: string) => {
    setIntegrations(prev => prev.filter(i => i.id !== id));
    toast({
        title: 'Assistente Removido',
        description: 'O assistente de IA foi removido com sucesso.',
    });
  };

  const NavButton = ({ id, label, icon: Icon, disabled }: { id: string; label: string; icon: React.ElementType, disabled?: boolean }) => (
    <Button
        variant={activeTab === id ? 'secondary' : 'ghost'}
        className="w-full justify-start"
        onClick={() => setActiveTab(id)}
        disabled={disabled}
    >
        <Icon className="mr-3 h-5 w-5" />
        {label}
    </Button>
  );

  return (
    <>
      <PageHeader title="Inteligência Artificial" navId="ai-management" />
      <p className="text-muted-foreground -mt-8 mb-6 max-w-2xl">
        Gerencie provedores de IA, roteamento de funcionalidades e monitore custos.
      </p>
      
      <div className="grid md:grid-cols-[240px_1fr] gap-8 items-start">
        <aside>
            <div className="flex flex-col gap-1">
                <NavButton id="providers" label="Provedores" icon={Plug} />
                <NavButton id="costs" label="Controle de Custos" icon={DollarSign} />
                <NavButton id="routing" label="Roteamento" icon={Waypoints} disabled />
            </div>
        </aside>

        <main>
           {activeTab === 'providers' && (
            <Card>
                <CardHeader>
                    <CardTitle>Provedores de IA</CardTitle>
                    <CardDescription>
                        Configure as chaves de API para cada provedor de IA. Você pode adicionar provedores personalizados.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <AIIntegrationsTable 
                        integrations={integrations}
                        onUpdateConfig={handleUpdateConfig}
                        onDelete={handleDeleteIntegration}
                    />
                    <Button variant="outline" onClick={handleOpenDialog} className="mt-6">
                        <PlusCircle className="mr-2" />
                        Adicionar Provedor
                    </Button>
                </CardContent>
            </Card>
           )}
           {activeTab === 'costs' && (
              <AICostsDashboard />
           )}
           {activeTab === 'routing' && (
               <Card>
                <CardHeader>
                    <CardTitle>Roteamento</CardTitle>
                    <CardDescription>Esta funcionalidade está em desenvolvimento.</CardDescription>
                </CardHeader>
                <CardContent className="h-48 flex items-center justify-center text-muted-foreground border-2 border-dashed rounded-lg">
                    Em breve.
                </CardContent>
               </Card>
           )}
        </main>
      </div>

      <EditAIIntegrationDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        integration={null} // Only for adding
        onSave={handleSaveIntegration}
      />
    </>
  );
}
