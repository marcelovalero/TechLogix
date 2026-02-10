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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import type { Partner, PartnerType, PartnerHomologationStatus, PartnerDocument } from '@/lib/types';
import { Building } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';

interface EditPartnerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  partner: Partner | null;
  onSave: (partner: Partner) => void;
}

const defaultPartner: Omit<Partner, 'id'> = {
  name: '',
  cnpj: '',
  type: 'Fornecedor',
  homologationStatus: 'Em Análise',
  documents: {
    contratoSocial: false,
    certidoes: false,
    portfolio: false,
  },
};

export function EditPartnerDialog({ open, onOpenChange, partner, onSave }: EditPartnerDialogProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState<Omit<Partner, 'id'>>(defaultPartner);

  useEffect(() => {
    if (open) {
      setFormData(partner ? { ...partner } : { ...defaultPartner });
    }
  }, [partner, open]);

  const handleChange = (field: keyof Omit<Partner, 'id' | 'documents'>, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleDocumentChange = (field: keyof PartnerDocument) => {
    setFormData(prev => ({
        ...prev,
        documents: {
            ...prev.documents,
            [field]: !prev.documents[field],
        }
    }));
  };

  const handleSave = () => {
    if (!formData.name || !formData.cnpj) {
      toast({
        variant: 'destructive',
        title: 'Campos obrigatórios',
        description: 'Nome e CNPJ são obrigatórios.',
      });
      return;
    }

    const newPartner: Partner = {
      id: partner?.id || `PARTNER-${Date.now()}`,
      ...formData,
    };
    onSave(newPartner);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Building className="w-6 h-6 text-primary" />
            {partner ? 'Editar Parceiro' : 'Novo Parceiro Comercial'}
          </DialogTitle>
          <DialogDescription>
            Cadastre clientes, fornecedores e projetistas e gerencie o status de homologação.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="partnerName">Nome da Empresa</Label>
              <Input id="partnerName" value={formData.name} onChange={(e) => handleChange('name', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="partnerCnpj">CNPJ</Label>
              <Input id="partnerCnpj" value={formData.cnpj} onChange={(e) => handleChange('cnpj', e.target.value)} />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="partnerType">Tipo de Parceiro</Label>
              <Select value={formData.type} onValueChange={(value: PartnerType) => handleChange('type', value)}>
                <SelectTrigger><SelectValue/></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Cliente">Cliente</SelectItem>
                  <SelectItem value="Fornecedor">Fornecedor</SelectItem>
                  <SelectItem value="Projetista">Projetista</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="partnerStatus">Status de Homologação</Label>
              <Select value={formData.homologationStatus} onValueChange={(value: PartnerHomologationStatus) => handleChange('homologationStatus', value)}>
                <SelectTrigger><SelectValue/></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Em Análise">Em Análise</SelectItem>
                  <SelectItem value="Homologado">Homologado</SelectItem>
                  <SelectItem value="Suspenso">Suspenso</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="space-y-3">
              <Label>Checklist de Documentos de Homologação</Label>
              <div className="flex flex-col space-y-2 rounded-md border p-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="doc-contrato" checked={formData.documents.contratoSocial} onCheckedChange={() => handleDocumentChange('contratoSocial')} />
                    <Label htmlFor="doc-contrato" className="font-normal">Contrato Social</Label>
                  </div>
                   <div className="flex items-center space-x-2">
                    <Checkbox id="doc-certidoes" checked={formData.documents.certidoes} onCheckedChange={() => handleDocumentChange('certidoes')} />
                    <Label htmlFor="doc-certidoes" className="font-normal">Certidões Negativas de Débito (CNDs)</Label>
                  </div>
                   <div className="flex items-center space-x-2">
                    <Checkbox id="doc-portfolio" checked={formData.documents.portfolio} onCheckedChange={() => handleDocumentChange('portfolio')} />
                    <Label htmlFor="doc-portfolio" className="font-normal">Portfólio de Projetos/Serviços</Label>
                  </div>
              </div>
          </div>

        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">Cancelar</Button>
          </DialogClose>
          <Button type="button" onClick={handleSave}>Salvar Parceiro</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
