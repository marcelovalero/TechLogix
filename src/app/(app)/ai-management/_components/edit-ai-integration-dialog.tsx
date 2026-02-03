'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { AIIntegration, AIType, AIAccessMethod, AICategory, AIIntegrationStatus } from '@/lib/types';
import { BrainCircuit } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface EditAIIntegrationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  integration: AIIntegration | null;
  onSave: (integration: AIIntegration) => void;
}

const defaultIntegration: Omit<AIIntegration, 'id'> = {
  name: '',
  description: '',
  type: 'IA Generativa',
  category: 'Outro',
  accessMethod: 'api',
  status: 'Inativa',
  config: {},
  notes: '',
};

export function EditAIIntegrationDialog({ open, onOpenChange, integration, onSave }: EditAIIntegrationDialogProps) {
  const { toast } = useToast();
  const [formData, setFormData] = React.useState<Omit<AIIntegration, 'id'>>(defaultIntegration);

  React.useEffect(() => {
    if (integration) {
      setFormData(integration);
    } else {
      setFormData(defaultIntegration);
    }
  }, [integration, open]);

  const handleChange = (field: keyof Omit<AIIntegration, 'id'>, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };
  
  const handleConfigChange = (field: keyof AIIntegration['config'], value: string) => {
      setFormData(prev => ({
          ...prev,
          config: {
              ...prev.config,
              [field]: value,
          }
      }))
  }

  const handleSave = () => {
    const newIntegration: AIIntegration = {
      ...formData,
      id: integration?.id || `ai-${Date.now()}`,
    };
    onSave(newIntegration);
    toast({
        title: integration ? 'Integração Atualizada' : 'Integração Adicionada',
        description: `A configuração para "${newIntegration.name}" foi salva.`
    })
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BrainCircuit className="w-6 h-6 text-primary" />
            {integration ? 'Editar Conector de IA' : 'Adicionar Novo Conector'}
          </DialogTitle>
          <DialogDescription>
            Configure os detalhes do serviço externo. Nenhuma chave de API real é necessária neste momento.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Nome
            </Label>
            <Input id="name" value={formData.name} onChange={(e) => handleChange('name', e.target.value)} className="col-span-3" placeholder="e.g., Genkit Transcription" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Descrição
            </Label>
            <Input id="description" value={formData.description} onChange={(e) => handleChange('description', e.target.value)} className="col-span-3" placeholder="Breve descrição da função deste conector"/>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="type" className="text-right">
              Tipo
            </Label>
            <Select value={formData.type} onValueChange={(value: AIType) => handleChange('type', value)}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Selecione um tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="IA Generativa">IA Generativa</SelectItem>
                <SelectItem value="IA Analítica">IA Analítica</SelectItem>
                <SelectItem value="API Externa">API Externa</SelectItem>
              </SelectContent>
            </Select>
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">
              Categoria
            </Label>
            <Select value={formData.category} onValueChange={(value: AICategory) => handleChange('category', value)}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Selecione uma categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Geração de texto">Geração de Texto</SelectItem>
                <SelectItem value="Análise">Análise</SelectItem>
                <SelectItem value="Classificação">Classificação</SelectItem>
                <SelectItem value="Validação">Validação</SelectItem>
                <SelectItem value="Orquestração">Orquestração</SelectItem>
                <SelectItem value="Outro">Outro</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="accessMethod" className="text-right">
              Método de Acesso
            </Label>
            <Select value={formData.accessMethod} onValueChange={(value: AIAccessMethod) => handleChange('accessMethod', value)}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select an access method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="api">API</SelectItem>
                <SelectItem value="webhook">Webhook</SelectItem>
                <SelectItem value="sdk">SDK</SelectItem>
              </SelectContent>
            </Select>
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="status" className="text-right">
              Status
            </Label>
            <Select value={formData.status} onValueChange={(value: AIIntegrationStatus) => handleChange('status', value)}>
              <SelectTrigger className="col-span-3">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Inativa">Inativa (Sem chave)</SelectItem>
                <SelectItem value="Configurada">Configurada (Estrutura pronta)</SelectItem>
                <SelectItem value="Ativa">Ativa (Chave inserida)</SelectItem>
              </SelectContent>
            </Select>
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="apiKey" className="text-right">
              API Key (Opcional)
            </Label>
            <Input id="apiKey" value={formData.config.apiKey || ''} onChange={(e) => handleConfigChange('apiKey', e.target.value)} className="col-span-3" placeholder="Nenhuma chave necessária agora" />
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="endpoint" className="text-right">
              Endpoint (Opcional)
            </Label>
            <Input id="endpoint" value={formData.config.endpoint || ''} onChange={(e) => handleConfigChange('endpoint', e.target.value)} className="col-span-3" placeholder="URL da API, se aplicável" />
          </div>
           <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="notes" className="text-right pt-2">
              Observações Técnicas
            </Label>
             <Textarea id="notes" value={formData.notes} onChange={(e) => handleChange('notes', e.target.value)} className="col-span-3" placeholder="e.g., Modelo específico, cabeçalhos necessários, versão..." />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancelar
            </Button>
          </DialogClose>
          <Button type="button" onClick={handleSave}>Salvar Configuração</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
