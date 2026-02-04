'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { FilePlus, Rocket } from 'lucide-react';
import { commercialProposals as initialProposals } from '@/lib/data';
import type { CommercialProposal, ProposalStatus } from '@/lib/types';
import { ProposalPipeline } from './_components/proposal-pipeline';
import { GoNoGoDialog } from './_components/go-no-go-dialog';
import { useToast } from '@/hooks/use-toast';

export default function CommercialPage() {
  const [proposals, setProposals] = React.useState<CommercialProposal[]>(initialProposals);
  const [isGoNoGoOpen, setIsGoNoGoOpen] = React.useState(false);
  const { toast } = useToast();

  React.useEffect(() => {
    // Check for expired proposals on mount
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
  }, []); // Run only once on mount

  const handleProposalMove = (proposalId: string, newStatus: ProposalStatus) => {
    setProposals(prev =>
      prev.map(p => (p.id === proposalId ? { ...p, status: newStatus } : p))
    );
  };
  
  return (
    <>
      <PageHeader title="Pipeline de Propostas Comerciais" navId="planning">
        <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsGoNoGoOpen(true)}>
                <Rocket className="mr-2" /> Análise Go/No-Go
            </Button>
            <Button>
                <FilePlus className="mr-2" /> Nova Proposta
            </Button>
        </div>
      </PageHeader>
      
      <ProposalPipeline proposals={proposals} onProposalMove={handleProposalMove} />

      <GoNoGoDialog open={isGoNoGoOpen} onOpenChange={setIsGoNoGoOpen} />
    </>
  );
}
