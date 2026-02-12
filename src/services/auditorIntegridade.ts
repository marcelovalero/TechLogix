// src/services/auditorIntegridade.ts
import type { Task, Ata } from '@/lib/types';
import { storageService } from './storageService';

type AuditResult = {
  hasIssues: boolean;
  warnings: string[];
};

export const integrityAuditorService = {
  /**
   * Realiza uma verificação leve nos dados principais do projeto.
   * Não bloqueia a aplicação, apenas gera alertas.
   */
  runAudit: (projectId: string): AuditResult => {
    const tasks = storageService.get<Task[]>('tasks') || [];
    const atas = storageService.get<Ata[]>('atasData') || [];
    
    const projectTasks = tasks.filter(t => t.project === projectId);
    const projectAtas = atas.filter(a => a.project === projectId);
    
    const warnings: string[] = [];

    // Verificação 1: Existem tarefas sem responsável?
    const unassignedTasks = projectTasks.filter(t => !t.responsibles || t.responsibles.length === 0);
    if (unassignedTasks.length > 0) {
      warnings.push(`${unassignedTasks.length} tarefas estão sem um responsável claro definido.`);
    }

    // Verificação 2: Existem atas importantes sem tarefas geradas?
    const importantAtasWithoutTasks = projectAtas.filter(a => 
      (a.hasStrategicAnalysis || a.subject.toLowerCase().includes('decisão')) &&
      !projectTasks.some(t => t.referenciaAta === a.id)
    );
    if (importantAtasWithoutTasks.length > 0) {
      warnings.push(`${importantAtasWithoutTasks.length} atas importantes não geraram tarefas rastreáveis.`);
    }

    return {
      hasIssues: warnings.length > 0,
      warnings,
    };
  },
};
