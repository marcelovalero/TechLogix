'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import type { CommercialProposal } from '@/lib/types';
import { commercialProposals as initialProposals } from '@/lib/data';
import { GoNoGoDialog } from './_components/go-no-go-dialog';
import { ProposalPipeline } from './_components/proposal-pipeline';

export default function CommercialPage() {
    const [proposals, setProposals] = React.useState<CommercialProposal[]>(initialProposals);
    const [isGoNoGoOpen, setIsGoNoGoOpen] = React.useState(false);

    const handleNewProposal = (assessmentResult: any) => {
        // Here you would proceed to the full proposal creation form
        // For now, let's just add a placeholder to the pipeline
        const newProposal: CommercialProposal = {
            id: `PROP-${Date.now()}`,
            projectName: `Nova Proposta ${proposals.length + 1}`,
            client: 'A Definir',
            status: 'Em Elaboração',
            value: 0,
            createdAt: new Date().toISOString(),
        };
        setProposals(prev => [newProposal, ...prev]);
        setIsGoNoGoOpen(false);
    };
    
    return (
        <>
            <PageHeader title="Comercial" navId="planning-costs">
                <Button onClick={() => setIsGoNoGoOpen(true)}>
                    <PlusCircle className="mr-2" />
                    Nova Proposta (Go/No-Go)
                </Button>
            </PageHeader>
            
            <ProposalPipeline proposals={proposals} />

            <GoNoGoDialog
                open={isGoNoGoOpen}
                onOpenChange={setIsGoNoGoOpen}
                onAssessmentComplete={handleNewProposal}
            />
        </>
    );
}
