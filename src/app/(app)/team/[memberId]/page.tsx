'use client';

import * as React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { teamMembers } from '@/lib/data';
import type { TeamMember } from '@/lib/types';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { MemberProfileHeader } from './_components/member-profile-header';
import { SkillsRadarChart } from './_components/skills-radar-chart';
import { ObjectivesProgress } from './_components/objectives-progress';
import { DevelopmentPlan } from './_components/development-plan';
import { KeyPerformanceIndicators } from './_components/key-performance-indicators';
import { CollaborationAndCulture } from './_components/collaboration-and-culture';

// Mock current user. In a real app, this would come from an auth context.
const currentUser: TeamMember = teamMembers.find(m => m.role === 'Admin') ?? teamMembers[0];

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

  const isManagerView = currentUser.role === 'Admin' || currentUser.role.includes('Gestor');
  const isViewingOwnProfile = currentUser.id === memberId;
  const showUserFeedbackActions = isViewingOwnProfile && !isManagerView;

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
        
        {/* Manager-only advanced metrics */}
        {isManagerView && (
          <>
            {member.keyIndicators && member.keyIndicators.length > 0 && <KeyPerformanceIndicators data={member.keyIndicators} />}
            {member.collaborationMetrics && member.culturalFit && <CollaborationAndCulture collaborationData={member.collaborationMetrics} cultureData={member.culturalFit} />}
          </>
        )}

        {(member.competencies && member.competencies.length > 0) && <SkillsRadarChart data={member.competencies} />}
        
        {(member.objectives && member.objectives.length > 0) && <ObjectivesProgress data={member.objectives} showActions={showUserFeedbackActions} />}
        
        {(member.developmentPlan && member.developmentPlan.length > 0) && <DevelopmentPlan data={member.developmentPlan} showActions={showUserFeedbackActions} />}
      </div>
    </>
  );
}
