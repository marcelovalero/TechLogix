'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { teamMembers } from '@/lib/data';
import type { TeamMember } from '@/lib/types';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Loader2 } from 'lucide-react';
import { MemberProfileHeader } from './_components/member-profile-header';
import { SkillsRadarChart } from './_components/skills-radar-chart';
import { ObjectivesProgress } from './_components/objectives-progress';
import { DevelopmentPlan } from './_components/development-plan';
import { CollaborationAndCulture } from './_components/collaboration-and-culture';
import { portfolioProjects } from '@/lib/portfolio-data';

// Mock current user. In a real app, this would come from an auth context.
const currentUser: TeamMember = teamMembers.find(m => m.role === 'Admin') ?? teamMembers[0];

export default function MemberProfilePage() {
  const router = useRouter();
  const params = useParams();
  const { memberId } = params;
  const [member, setMember] = useState<TeamMember | null>(null);
  const [projectCount, setProjectCount] = useState(0);

  useEffect(() => {
    if (memberId) {
      const foundMember = teamMembers.find(m => m.id === memberId);
      setMember(foundMember || null);

      // Calculate project count
      const count = portfolioProjects.filter(p => p.teamMemberIds.includes(memberId as string)).length;
      setProjectCount(count);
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
        <Button variant="outline" onClick={() => router.back()} size="sm">
          <ChevronLeft className="mr-2" />
          Voltar para Equipe
        </Button>
      </PageHeader>

      <div className="space-y-8">
        <MemberProfileHeader member={member} projectCount={projectCount} />
        
        {/* Manager-only advanced metrics */}
        {isManagerView && (
          <>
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
