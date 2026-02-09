import { storageService } from './storageService';
import type { Task, TeamMember } from '@/lib/types';

export const teamService = {
  getWorkloadReport: () => {
    const tasks = storageService.get<Task[]>('tasksData') || [];
    const members = storageService.get<TeamMember[]>('teamMembersData') || [];

    if (!tasks.length || !members.length) return [];

    return members.map(member => {
      // Filtra tarefas ativas (não concluídas/arquivadas) onde o membro é responsável ou designado
      const activeTasks = tasks.filter(t => 
        (t.responsibles.includes(member.name) || (t.assignees && t.assignees.some(a => a.member.id === member.id))) &&
        (t.status !== 'Concluído' && t.status !== 'Arquivado')
      );

      // Identifica tarefas em atraso (comparando com a data atual)
      const hoje = new Date();
      hoje.setHours(0,0,0,0);
      const overdueTasks = activeTasks.filter(t => new Date(t.date) < hoje);

      const status = overdueTasks.length > 0 ? 'critical' : activeTasks.length > 5 ? 'warning' : 'stable';

      return {
        memberId: member.id,
        memberName: member.name,
        memberRole: member.role,
        memberCompany: member.company,
        taskCount: activeTasks.length,
        overdueCount: overdueTasks.length,
        status,
      };
    });
  }
};
