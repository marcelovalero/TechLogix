'use client';

import { useState, useEffect } from 'react';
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
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { FilePlus, RotateCcw } from 'lucide-react';
import type { CommercialProposal, ProposalStatus } from '@/lib/types';
import { standardScopes, disciplineOptions } from '@/lib/scopes-data';

interface EditProposalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  proposal: CommercialProposal | null;
  onSave: (proposal: CommercialProposal) => void;
}

const defaultProposal: Partial<CommercialProposal> = {
    projectName: '',
    client: '',
    value: 0,
    status: 'Em Elaboração',
    discipline: '',
    scope: '',
    createdAt: new Date().toISOString(),
};

export function EditProposalDialog({ open, onOpenChange, proposal, onSave }: EditProposalDialogProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState<Partial<CommercialProposal>>(defaultProposal);

  useEffect(() => {
    if (open) {
      setFormData(proposal ? { ...proposal } : { ...defaultProposal });
    }
  }, [proposal, open]);

  const handleChange = (field: keyof CommercialProposal, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };
  
  const handleDisciplineChange = (discipline: string) => {
    setFormData(prev => ({
        ...prev,
        discipline,
        scope: standardScopes[discipline] || '',
    }));
  };

  const handleResetScope = () => {
    if (formData.discipline) {
      setFormData(prev => ({
        ...prev,
        scope: standardScopes[formData.discipline!] || ''
      }));
       toast({ title: "Escopo resetado", description: "O escopo foi revertido para o padrão da disciplina." });
    }
  };

  const handleSave = () => {
    if (!formData.projectName || !formData.client || !formData.value) {
      toast({
        variant: 'destructive',
        title: 'Campos obrigatórios',
        description: 'Por favor, preencha todos os campos da proposta.',
      });
      return;
    }

    const newProposal: CommercialProposal = {
      id: proposal?.id || `PROP-${Date.now()}`,
      ...defaultProposal,
      ...formData,
    } as CommercialProposal;
    onSave(newProposal);
  };

  const isEditing = !!proposal;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FilePlus className="w-6 h-6 text-primary" />
            {isEditing ? 'Editar Proposta Comercial' : 'Criar Nova Proposta'}
          </DialogTitle>
          <DialogDescription>
            Preencha os detalhes da proposta. O escopo será preenchido automaticamente ao selecionar uma disciplina.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="projectName">Nome do Projeto</Label>
              <Input id="projectName" value={formData.projectName || ''} onChange={(e) => handleChange('projectName', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="client">Cliente</Label>
              <Input id="client" value={formData.client || ''} onChange={(e) => handleChange('client', e.target.value)} />
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="value">Valor (R$)</Label>
              <Input id="value" type="number" value={formData.value || ''} onChange={(e) => handleChange('value', parseFloat(e.target.value) || 0)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={formData.status} onValueChange={(value: ProposalStatus) => handleChange('status', value)}>
                <SelectTrigger><SelectValue/></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Em Elaboração">Em Elaboração</SelectItem>
                  <SelectItem value="Enviada">Enviada</SelectItem>
                  <SelectItem value="Em Negociação">Em Negociação</SelectItem>
                  <SelectItem value="Ganha">Ganha</SelectItem>
                  <SelectItem value="Perdida">Perdida</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="validityDate">Data de Validade</Label>
              <Input id="validityDate" type="date" value={formData.validityDate?.split('T')[0] || ''} onChange={(e) => handleChange('validityDate', e.target.value)} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="discipline">Disciplina</Label>
            <Select value={formData.discipline} onValueChange={handleDisciplineChange}>
                <SelectTrigger><SelectValue placeholder="Selecione uma disciplina para preencher o escopo padrão" /></SelectTrigger>
                <SelectContent>
                    {disciplineOptions.map(opt => (
                        <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
          </div>

           <div className="space-y-2">
            <div className="flex justify-between items-center">
                <Label htmlFor="scope">Escopo do Serviço</Label>
                <Button variant="ghost" size="sm" onClick={handleResetScope} disabled={!formData.discipline}>
                    <RotateCcw className="mr-2 h-3 w-3" />
                    Resetar para Padrão
                </Button>
            </div>
            <Textarea 
                id="scope" 
                value={formData.scope || ''} 
                onChange={(e) => handleChange('scope', e.target.value)} 
                className="h-48"
                placeholder="Selecione uma disciplina acima para um texto padrão ou escreva o escopo aqui."
            />
          </div>

        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">Cancelar</Button>
          </DialogClose>
          <Button type="button" onClick={handleSave}>Salvar Proposta</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
