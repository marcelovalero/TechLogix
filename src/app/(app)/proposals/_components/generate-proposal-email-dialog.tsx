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
import { useToast } from '@/hooks/use-toast';
import type { Budget } from '@/lib/types';
import { sendProposalEmail } from '@/app/actions/send-proposal-email';
import { Loader2, Send } from 'lucide-react';

interface GenerateProposalEmailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  budget: Budget | null;
}

export function GenerateProposalEmailDialog({ open, onOpenChange, budget }: GenerateProposalEmailDialogProps) {
  const { toast } = useToast();
  const [clientName, setClientName] = React.useState('');
  const [clientEmail, setClientEmail] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);

  React.useEffect(() => {
    if (budget) {
      setClientName(budget.clients[0] || '');
      // In a real app, you'd fetch the client's email from a CRM or have it in the budget data.
      // For now, we'll leave it blank.
      setClientEmail('');
    }
  }, [budget]);

  const handleSend = async () => {
    if (!budget || !clientName || !clientEmail) {
      toast({
        variant: 'destructive',
        title: 'Campos obrigatórios',
        description: 'Por favor, preencha o nome e o e-mail do cliente.',
      });
      return;
    }
    
    setIsLoading(true);

    const formatCurrency = (value: number) =>
      new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

    const result = await sendProposalEmail({
      clientName,
      clientEmail,
      projectName: budget.projectName,
      architectName: budget.architect,
      totalValue: formatCurrency(budget.total),
      version: budget.version,
    });

    setIsLoading(false);

    if (result.success) {
      toast({
        title: 'E-mail Enviado!',
        description: `Proposta para "${budget.projectName}" enviada para ${clientEmail}.`,
      });
      onOpenChange(false);
    } else {
      toast({
        variant: 'destructive',
        title: 'Falha no Envio',
        description: result.error || 'Não foi possível enviar o e-mail. Tente novamente.',
      });
    }
  };

  if (!budget) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Enviar Proposta por E-mail</DialogTitle>
          <DialogDescription>
            Prepare e envie a proposta comercial para o cliente.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="project" className="text-right">
              Projeto
            </Label>
            <Input id="project" value={budget.projectName} disabled className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Nome do Cliente
            </Label>
            <Input id="name" value={clientName} onChange={(e) => setClientName(e.target.value)} className="col-span-3" />
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              E-mail do Cliente
            </Label>
            <Input id="email" type="email" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} className="col-span-3" placeholder="cliente@email.com" />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline" disabled={isLoading}>
              Cancelar
            </Button>
          </DialogClose>
          <Button type="button" onClick={handleSend} disabled={isLoading}>
            {isLoading ? <Loader2 className="mr-2 animate-spin" /> : <Send className="mr-2" />}
            {isLoading ? 'Enviando...' : 'Enviar Proposta'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
