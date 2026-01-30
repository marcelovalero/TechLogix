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
import type { Budget } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { sendProposalEmail } from '@/app/actions/send-proposal-email';
import { Mail, Loader2, Send } from 'lucide-react';
import { teamMembers } from '@/lib/data';

interface GenerateProposalEmailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  budget: Budget | null;
}

export function GenerateProposalEmailDialog({ open, onOpenChange, budget }: GenerateProposalEmailDialogProps) {
  const { toast } = useToast();
  const [loading, setLoading] = React.useState(false);

  const handleSendEmail = async () => {
    if (!budget) return;

    const clientName = budget.clients[0];
    const client = teamMembers.find(m => m.name === clientName);

    if (!client || !client.email) {
      toast({
        variant: 'destructive',
        title: 'Cliente não encontrado',
        description: `Não foi possível encontrar o e-mail para o cliente "${clientName}".`,
      });
      return;
    }
    
    setLoading(true);

    const result = await sendProposalEmail({
      clientName: client.name,
      clientEmail: client.email,
      projectName: budget.projectName,
      architectName: budget.architect,
      totalValue: budget.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 }),
      version: budget.version,
    });
    
    setLoading(false);

    if (result.success) {
      toast({
        title: 'E-mail Enviado!',
        description: `A proposta foi enviada com sucesso para ${client.email}.`,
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-primary" />
            Enviar Proposta por E-mail
          </DialogTitle>
          <DialogDescription>
            Confirme o envio da proposta para o cliente. O e-mail será enviado usando o serviço Resend.
          </DialogDescription>
        </DialogHeader>
        
        {budget && (
             <div className="space-y-4 py-4 text-sm">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Projeto:</span>
                    <span className="font-semibold">{budget.projectName}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Cliente:</span>
                    <span className="font-semibold">{budget.clients[0]}</span>
                </div>
                 <div className="flex justify-between">
                    <span className="text-muted-foreground">Enviar para:</span>
                    <span className="font-semibold">{teamMembers.find(m => m.name === budget.clients[0])?.email || 'E-mail não encontrado'}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Valor Total:</span>
                    <span className="font-semibold">R$ {budget.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                </div>
             </div>
        )}
        
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" disabled={loading}>Cancelar</Button>
          </DialogClose>
          <Button onClick={handleSendEmail} disabled={loading || !teamMembers.find(m => m.name === budget?.clients[0])?.email}>
            {loading ? (
                <Loader2 className="mr-2 animate-spin" />
            ) : (
                <Send className="mr-2"/>
            )}
            {loading ? 'Enviando...' : 'Confirmar e Enviar'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
