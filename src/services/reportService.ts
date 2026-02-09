import { storageService } from './storageService';
import { Task, FinancialProject, EntityId } from '@/lib/types';
import { projectService } from './projectService';

export const reportService = {
  getExecutiveSummary: (projectId: EntityId) => {
    const tasks = storageService.get<Task[]>('tasks') || [];
    const financials = storageService.get<FinancialProject[]>('financial_projects') || [];
    const project = projectService.getProjectsByUser('admin-id', 'Admin').find(p => p.id === projectId);
    
    const projectTasks = tasks.filter(t => t.project === projectId);
    const finance = financials.find(f => f.id === projectId);

    const completedTasks = projectTasks.filter(t => t.status === 'Concluído' || t.status === 'Arquivado').length;
    const progressPercent = projectTasks.length > 0 ? (completedTasks / projectTasks.length) * 100 : 0;

    return {
      projectName: project?.projectName || projectId,
      progress: progressPercent,
      totalTasks: projectTasks.length,
      pendingCritical: projectTasks.filter(t => t.priority === 'High' && t.status !== 'Concluído' && t.status !== 'Arquivado').length,
      financialHealth: finance ? {
        margin: finance.margin,
        status: finance.margin > 20 ? 'Saudável' : 'Alerta'
      } : null,
      recentDecisions: projectTasks.filter(t => t.origin === 'ata').slice(0, 5)
    };
  }
};
