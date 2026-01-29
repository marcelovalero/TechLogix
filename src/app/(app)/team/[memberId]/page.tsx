'use client';

import * as React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { teamMembers } from '@/lib/data';
import type { TeamMember } from '@/lib/types';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { MemberProfileHeader } from './_components/member-profile-header';
import { CompetencyRadarChart } from './_components/competency-radar-chart';
import { ObjectivesProgress } from './_components/objectives-progress';
import { DevelopmentPlan } from './_components/development-plan';

export default function MemberProfilePage() {
  const router = useRouter();
  const params = useParams();
  const { memberId } = params;
  const [member, setMember] = React.useState<TeamMember | null>(null);

  React.useEffect(() => {
    if (memberId) {
      const foundMember = teamMembers.find(m => m.id === memberId);
      setMember(foundMember || null);
    }
  }, [memberId]);

  if (!member) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <>
      <PageHeader title="Perfil do Colaborador" navId="team">
        <Button variant="outline" onClick={() => router.push('/team')}>
          <ArrowLeft className="mr-2" />
          Voltar para Equipe
        </Button>
      </PageHeader>

      <div className="space-y-8">
        <MemberProfileHeader member={member} />
        
        {(member.competencies && member.competencies.length > 0) && <CompetencyRadarChart data={member.competencies} />}
        
        {(member.objectives && member.objectives.length > 0) && <ObjectivesProgress data={member.objectives} />}
        
        {(member.developmentPlan && member.developmentPlan.length > 0) && <DevelopmentPlan data={member.developmentPlan} />}
      </div>
    </>
  );
}
