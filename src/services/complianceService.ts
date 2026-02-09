import { storageService } from './storageService';
import type { Task, EntityId } from '@/lib/types';

export const complianceService = {
  /**
   * Verifica se uma obra está apta para certificação
   * @returns { canIssue: boolean, pendingTasks: number, criticalIssues: string[] }
   */
  checkProjectReadiness: (projectId: EntityId) => {
    const allTasks = storageService.get<Task[]>('tasksData') || [];
    
    // 1. Filtra tarefas desta obra que não estão concluídas
    const unfinishedTasks = allTasks.filter(t => 
      t.project === projectId && 
      t.status !== 'Concluído' && 
      t.status !== 'Arquivado'
    );

    // 2. Identifica pendências críticas (ex: Prioridade Alta ou origem de Ata)
    const criticalIssues = unfinishedTasks
      .filter(t => t.priority === 'High' || t.origin === 'ata')
      .map(t => t.subject);

    return {
      canIssue: unfinishedTasks.length === 0,
      pendingCount: unfinishedTasks.length,
      criticalIssues: criticalIssues
    };
  }
};
