'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import type { TeamMember } from '@/lib/types';
import { Building, Briefcase, Mail, Award } from 'lucide-react';

interface MemberProfileHeaderProps {
  member: TeamMember;
  projectCount: number;
}

export function MemberProfileHeader({ member, projectCount }: MemberProfileHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <Avatar className="h-32 w-32 border-4 border-primary/50">
        <AvatarImage src={member.avatarUrl} alt={member.name} data-ai-hint={member.avatarHint} />
        <AvatarFallback className="text-4xl">{member.name.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className="space-y-2 text-center sm:text-left">
        <h1 className="text-4xl font-bold font-headline text-primary">{member.name}</h1>
        <div className="flex flex-wrap justify-center sm:justify-start items-center gap-x-4 gap-y-2 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4" />
            <span>{member.function}</span>
          </div>
          <div className="flex items-center gap-2">
            <Building className="w-4 h-4" />
            <span>{member.company}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <span>{member.email}</span>
          </div>
          {projectCount > 0 && (
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span>{projectCount} Projeto(s) no Portfólio</span>
            </div>
          )}
        </div>
         <Badge variant={member.status === 'Active' ? 'secondary' : 'outline'}>{member.status}</Badge>
      </div>
    </div>
  );
}
