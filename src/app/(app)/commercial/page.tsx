'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { FilePlus, Rocket, Building } from 'lucide-react';
import { commercialProposals as initialProposals, partners as initialPartners } from '@/lib/data';
import type { CommercialProposal, ProposalStatus, Partner } from '@/lib/types';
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
} from "@/components/ui/alert-dialog";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { PartnersTable } from './_components/partners-table';
import { EditPartnerDialog } from './_components/edit-partner-dialog';

export default function CommercialPage() {
  const [proposals, setProposals] = React.useState<CommercialProposal[]>([]);
  const [partners, setPartners] = React.useState<Partner[]>([]);

  const [isGoNoGoOpen, setIsGoNoGoOpen] = React.useState(false);
  const [isEditProposalOpen, setIsEditProposalOpen] = React.useState(false);
  const [isEditPartnerOpen, setIsEditPartnerOpen] = React.useState(false);

  const [proposalToEdit, setProposalToEdit] = React.useState<CommercialProposal | null>(null);
  const [proposalToDelete, setProposalToDelete] = React.useState<string | null>(null);
  const [partnerToEdit, setPartnerToEdit] = React.useState<Partner | null>(null);

  const { toast } = useToast();
  
  React.useEffect(() => {
    try {
      const storedProposals = localStorage.getItem('commercialProposals');
      if (storedProposals) {
        setProposals(JSON.parse(storedProposals));
      } else {
        setProposals(initialProposals);
      }
      
      const storedPartners = localStorage.getItem('commercialPartners');
       if (storedPartners) {
        setPartners(JSON.parse(storedPartners));
      } else {
        setPartners(initialPartners);
      }

    } catch(e) {
      console.error("Failed to load data from localStorage", e);
      setProposals(initialProposals);
      setPartners(initialPartners);
    }
  }, []);

  React.useEffect(() => {
    try {
      localStorage.setItem('commercialProposals', JSON.stringify(proposals));
      localStorage.setItem('commercialPartners', JSON.stringify(partners));
    } catch (e) {
      console.error("Failed to save data to localStorage", e);
    }
  }, [proposals, partners]);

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

  const handleOpenEditProposalDialog = (proposal: CommercialProposal | null) => {
    setProposalToEdit(proposal);
    setIsEditProposalOpen(true);
  };
  
  const handleOpenEditPartnerDialog = (partner: Partner | null) => {
    setPartnerToEdit(partner);
    setIsEditPartnerOpen(true);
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

  const handleSavePartner = (partner: Partner) => {
    setPartners(prev => {
      const exists = prev.some(p => p.id === partner.id);
      if (exists) {
        return prev.map(p => (p.id === partner.id ? partner : p));
      }
      return [partner, ...prev];
    });
    toast({
        title: partnerToEdit ? 'Parceiro Atualizado' : 'Parceiro Adicionado',
        description: `A empresa "${partner.name}" foi salva com sucesso.`
    });
    setIsEditPartnerOpen(false);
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
      <PageHeader title="Gestão Comercial" navId="planning">
        <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsGoNoGoOpen(true)}>
                <Rocket className="mr-2" /> Análise Go/No-Go
            </Button>
             <Button variant="outline" onClick={() => handleOpenEditPartnerDialog(null)}>
                <Building className="mr-2" /> Novo Parceiro
            </Button>
            <Button onClick={() => handleOpenEditProposalDialog(null)}>
                <FilePlus className="mr-2" /> Nova Proposta
            </Button>
        </div>
      </PageHeader>
      
      <div className="space-y-8">
        <ProposalPipeline 
          proposals={proposals} 
          onProposalMove={handleProposalMove}
          onEdit={handleOpenEditProposalDialog}
          onDelete={(id) => setProposalToDelete(id)}
        />

        <Card>
            <CardHeader>
                <CardTitle>Gestão de Parceiros</CardTitle>
                <CardDescription>Cadastre e homologue clientes, fornecedores e projetistas para garantir a conformidade e a segurança de seus projetos.</CardDescription>
            </CardHeader>
            <CardContent>
                <PartnersTable partners={partners} onEdit={handleOpenEditPartnerDialog}/>
            </CardContent>
        </Card>
      </div>

      <GoNoGoDialog open={isGoNoGoOpen} onOpenChange={setIsGoNoGoOpen} />

      <EditProposalDialog 
        open={isEditProposalOpen}
        onOpenChange={setIsEditProposalOpen}
        proposal={proposalToEdit}
        onSave={handleSaveProposal}
      />
      
      <EditPartnerDialog
        open={isEditPartnerOpen}
        onOpenChange={setIsEditPartnerOpen}
        partner={partnerToEdit}
        onSave={handleSavePartner}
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
