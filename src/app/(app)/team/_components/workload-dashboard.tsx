'use client';

import * as React from 'react';
import { teamService } from '@/services/teamService';
import { Progress } from "@/components/ui/progress";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { teamMembers as initialTeamMembers } from '@/lib/data';
import { storageService } from '@/services/storageService';
import type { TeamMember } from '@/lib/types';


type WorkloadStatus = 'critical' | 'warning' | 'stable';

const statusStyles: Record<WorkloadStatus, string> = {
  critical: 'bg-destructive/10 text-destructive border-destructive/20',
  warning: 'bg-health-warning/10 text-health-warning-foreground border-health-warning/20',
  stable: 'bg-health-good/10 text-health-good-foreground border-health-good/20'
};

export function WorkloadDashboard() {
  const [report, setReport] = React.useState<ReturnType<typeof teamService.getWorkloadReport>>([]);
  const [allMembers, setAllMembers] = React.useState<TeamMember[]>(initialTeamMembers);

  React.useEffect(() => {
    // On mount, get the data from our services.
    const workloadReport = teamService.getWorkloadReport();
    setReport(workloadReport);

    const storedMembers = storageService.get<TeamMember[]>('teamMembersData');
    if (storedMembers) {
      setAllMembers(storedMembers);
    }
  }, []);

  return (
    <Card>
        <CardHeader>
            <CardTitle>Carga de Trabalho da Equipe</CardTitle>
            <CardDescription>Resumo de tarefas ativas e em atraso por colaborador.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                {report && report.length > 0 ? report.sort((a,b) => b.taskCount - a.taskCount).map(staff => {
                  const memberDetails = allMembers.find(m => m.id === staff.memberId);
                  const progressValue = Math.min((staff.taskCount / 10) * 100, 100); // Cap at 100%, 10 is the arbitrary limit.

                  return (
                    <div key={staff.memberId} className="bg-card/50 p-4 rounded-lg border">
                        <div className="flex justify-between items-center mb-3">
                        <div className="flex items-center gap-3">
                           <Avatar>
                              <AvatarImage src={memberDetails?.avatarUrl} alt={staff.memberName} data-ai-hint={memberDetails?.avatarHint} />
                              <AvatarFallback>{staff.memberName.charAt(0)}</AvatarFallback>
                           </Avatar>
                            <div>
                                <span className="text-sm font-semibold text-foreground">{staff.memberName}</span>
                                <p className="text-xs text-muted-foreground">{staff.memberCompany}</p>
                            </div>
                        </div>
                        <span className={cn('text-xs font-bold px-2 py-1 rounded-full', statusStyles[staff.status])}>
                            {staff.taskCount} TAREFA(S) ATIVA(S)
                        </span>
                        </div>
                        
                        <div className="space-y-1">
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Capacidade (de 10)</span>
                            {staff.overdueCount > 0 && <span className="font-bold text-destructive">{staff.overdueCount} em atraso</span>}
                        </div>
                        <Progress value={progressValue} className="h-2" />
                        </div>
                    </div>
                  );
                }) : (
                  <p className="text-center text-muted-foreground py-8">Nenhum dado de carga de trabalho para exibir.</p>
                )}
            </div>
        </CardContent>
    </Card>
  );
}
