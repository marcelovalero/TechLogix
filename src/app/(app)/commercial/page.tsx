'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { FilePlus, Rocket } from 'lucide-react';
import { commercialProposals as initialProposals } from '@/lib/data';
import type { CommercialProposal, ProposalStatus } from '@/lib/types';
import { ProposalPipeline } from './_components/proposal-pipeline';
import { GoNoGoDialog } from './_components/go-no-go-dialog';
import { EditProposalDialog } from './_components/edit-proposal-dialog';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export default function CommercialPage() {
  const [proposals, setProposals] = React.useState<CommercialProposal[]>([]);
  const [isGoNoGoOpen, setIsGoNoGoOpen] = React.useState(false);
  const [isEditProposalOpen, setIsEditProposalOpen] = React.useState(false);
  const [proposalToEdit, setProposalToEdit] = React.useState<CommercialProposal | null>(null);
  const [proposalToDelete, setProposalToDelete] = React.useState<string | null>(null);

  const { toast } = useToast();
  
  React.useEffect(() => {
    try {
      const stored = localStorage.getItem('commercialProposals');
      if (stored) {
        setProposals(JSON.parse(stored));
      } else {
        setProposals(initialProposals);
      }
    } catch(e) {
      console.error("Failed to load proposals from localStorage", e);
      setProposals(initialProposals);
    }
  }, []);

  React.useEffect(() => {
    try {
      localStorage.setItem('commercialProposals', JSON.stringify(proposals));
    } catch (e) {
      console.error("Failed to save proposals to localStorage", e);
    }
  }, [proposals]);

  React.useEffect(() => {
    // Check for expired proposals
    const today = new Date().toISOString().split('T')[0];
    let updated = false;
    const updatedProposals = proposals.map(p => {
      if (p.validityDate && p.validityDate < today && p.status !== 'Ganha' && p.status !== 'Perdida' && p.status !== 'Expirada') {
        updated = true;
        return { ...p, status: 'Expirada' as ProposalStatus };
      }
      return p;
    });

    if (updated) {
      setProposals(updatedProposals);
      toast({
        title: 'Propostas Expiradas',
        description: 'Algumas propostas tiveram seu status atualizado para "Expirada".',
      });
    }
  }, []);

  const handleProposalMove = (proposalId: string, newStatus: ProposalStatus) => {
    setProposals(prev =>
      prev.map(p => (p.id === proposalId ? { ...p, status: newStatus } : p))
    );
  };

  const handleOpenEditDialog = (proposal: CommercialProposal | null) => {
    setProposalToEdit(proposal);
    setIsEditProposalOpen(true);
  };

  const handleSaveProposal = (proposal: CommercialProposal) => {
    setProposals(prev => {
      const exists = prev.some(p => p.id === proposal.id);
      if (exists) {
        return prev.map(p => (p.id === proposal.id ? proposal : p));
      }
      return [proposal, ...prev];
    });
    toast({
        title: proposalToEdit ? 'Proposta Atualizada' : 'Proposta Criada',
        description: `A proposta "${proposal.projectName}" foi salva com sucesso.`
    });
    setIsEditProposalOpen(false);
  };
  
  const handleDeleteProposal = () => {
    if(!proposalToDelete) return;
    setProposals(prev => prev.filter(p => p.id !== proposalToDelete));
    toast({
        title: 'Proposta Excluída',
        description: 'A proposta foi removida do pipeline.',
    });
    setProposalToDelete(null);
  }
  
  return (
    <>
      <PageHeader title="Pipeline de Propostas Comerciais" navId="planning">
        <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsGoNoGoOpen(true)}>
                <Rocket className="mr-2" /> Análise Go/No-Go
            </Button>
            <Button onClick={() => handleOpenEditDialog(null)}>
                <FilePlus className="mr-2" /> Nova Proposta
            </Button>
        </div>
      </PageHeader>
      
      <ProposalPipeline 
        proposals={proposals} 
        onProposalMove={handleProposalMove}
        onEdit={handleOpenEditDialog}
        onDelete={(id) => setProposalToDelete(id)}
      />

      <GoNoGoDialog open={isGoNoGoOpen} onOpenChange={setIsGoNoGoOpen} />

      <EditProposalDialog 
        open={isEditProposalOpen}
        onOpenChange={setIsEditProposalOpen}
        proposal={proposalToEdit}
        onSave={handleSaveProposal}
      />
      
      <AlertDialog open={!!proposalToDelete} onOpenChange={() => setProposalToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita e excluirá permanentemente esta proposta.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteProposal}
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
