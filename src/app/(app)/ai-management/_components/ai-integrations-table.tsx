'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Save, Trash2, Zap } from 'lucide-react';
import type { AIIntegration } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface AIIntegrationsProps {
  integrations: AIIntegration[];
  onUpdateConfig: (id: string, config: Partial<AIIntegration['config']>) => void;
  onDelete: (id: string) => void;
}

export function AIIntegrationsTable({ integrations, onUpdateConfig, onDelete }: AIIntegrationsProps) {
  const { toast } = useToast();
  const [apiKeys, setApiKeys] = useState<Record<string, string>>({});
  const [integrationToDelete, setIntegrationToDelete] = useState<AIIntegration | null>(null);

  const handleKeyChange = (id: string, value: string) => {
    setApiKeys(prev => ({ ...prev, [id]: value }));
  };

  const handleSave = (id: string) => {
    if (apiKeys[id] && apiKeys[id].trim()) {
        onUpdateConfig(id, { apiKey: apiKeys[id] });
        setApiKeys(prev => ({...prev, [id]: ''})); // Clear input after save
    } else {
        toast({ variant: 'destructive', title: 'Nenhuma chave inserida', description: 'Digite uma nova chave de API para salvar.' });
    }
  };

  const handleTest = (id: string) => {
    toast({
      title: 'Teste de Conexão',
      description: 'Esta funcionalidade será implementada em uma próxima etapa.',
    });
  }

  const confirmDelete = (integration: AIIntegration) => {
    setIntegrationToDelete(integration);
  };

  const handleDelete = () => {
    if (integrationToDelete) {
      onDelete(integrationToDelete.id);
      setIntegrationToDelete(null);
    }
  }

  return (
    <>
    <div className="space-y-3">
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,0.5fr)] items-center px-4 py-2 text-xs font-semibold text-muted-foreground">
            <span>Provedor</span>
            <span>API Key</span>
            <span className="text-right">Ações</span>
        </div>
        <div className="border rounded-lg divide-y">
            {integrations.map((integration) => (
                <div key={integration.id} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,0.5fr)] items-center p-4 gap-4">
                    <div className="flex items-center gap-2 truncate">
                        <span className={cn(
                            'h-2.5 w-2.5 rounded-full flex-shrink-0',
                            integration.status === 'Ativa' ? 'bg-green-500' : 'bg-yellow-500'
                        )} />
                        <span className="font-medium truncate">{integration.name}</span>
                        {integration.notes?.includes('Padrão') && <Badge variant="outline">Padrão</Badge>}
                    </div>
                    <div>
                        <Input 
                            type="password"
                            placeholder={integration.config?.apiKey ? 'Chave configurada ✓ (digite nova para substituir)' : 'Nenhuma chave configurada'}
                            value={apiKeys[integration.id] || ''}
                            onChange={(e) => handleKeyChange(integration.id, e.target.value)}
                        />
                    </div>
                    <div className="flex justify-end items-center">
                         <Button variant="ghost" size="icon" onClick={() => handleTest(integration.id)} title="Testar Conexão">
                            <Zap className="h-4 w-4 text-yellow-400" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleSave(integration.id)} title="Salvar Chave">
                            <Save className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => confirmDelete(integration)} title="Excluir" className="text-destructive hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            ))}
        </div>
    </div>
    
     <AlertDialog open={!!integrationToDelete} onOpenChange={() => setIntegrationToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita e excluirá permanentemente o conector "{integrationToDelete?.name}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setIntegrationToDelete(null)}>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              variant="destructive"
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
