import { parse, isValid } from 'date-fns';

const dateParser = (dateStr: string): Date | null => {
    try {
        // MS Project format from MS Project PDF export is often 'E dd/MM/yy' -> 'Ter 08/07/25'
        // But the parser service provides ISO format 'YYYY-MM-DD'
        const parsed = new Date(dateStr);
        return isValid(parsed) ? parsed : null;
    } catch (e) {
        return null;
    }
};

export interface AuditIssue {
  taskId: string;
  taskName: string;
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  message: string;
  recommendation: string;
}

export const scheduleAuditService = {
  runFullDiagnostic: (tasks: any[]): AuditIssue[] => {
    const issues: AuditIssue[] = [];
    if (!tasks || tasks.length === 0) return issues;
    
    const taskIds = new Set(tasks.map(t => t.id));

    tasks.forEach(task => {
      // 1. Detecção de Tarefas Órfãs (Sem predecessora ou sucessora)
      const hasPredecessor = task.predecessors && task.predecessors.length > 0;
      const hasSuccessor = tasks.some((t: any) => t.predecessors && t.predecessors.includes(task.id));
      
      // The first task is allowed to not have a predecessor
      if (!hasPredecessor && task.id !== tasks[0].id) { 
        issues.push({
          taskId: task.id,
          taskName: task.name,
          severity: 'CRITICAL',
          message: 'Tarefa "Ancorada": Não possui predecessoras.',
          recommendation: 'Vincule a uma tarefa anterior para que o atraso seja propagado.'
        });
      }

      // 2. Inconsistência de Datas (Início após o Término)
      const startDate = dateParser(task.start);
      const endDate = dateParser(task.end);

      if (startDate && endDate && startDate > endDate) {
        issues.push({
          taskId: task.id,
          taskName: task.name,
          severity: 'CRITICAL',
          message: 'Cronologia Impossível: Início posterior ao término.',
          recommendation: 'Revise a duração ou as restrições de data no MS Project.'
        });
      }

      // 3. Alerta de Caminho Crítico Isolado
      // The last task is allowed to not have a successor
      if (task.isCritical && !hasSuccessor && task.id !== tasks[tasks.length -1].id) {
        issues.push({
          taskId: task.id,
          taskName: task.name,
          severity: 'WARNING',
          message: 'Caminho Crítico Interrompido.',
          recommendation: 'Verifique se esta tarefa realmente não trava a entrega final.'
        });
      }
    });

    return issues;
  }
};
