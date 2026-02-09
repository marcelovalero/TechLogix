import { storageService } from './storageService';
import type { Task } from '@/lib/types';

export const taskService = {
  getTasksByProject: (projectId: string): Task[] => {
    // Busca todas as tarefas do storage central
    const allTasks = storageService.get<Task[]>('tasksData') || [];
    
    // Filtro absoluto: apenas o que pertence a este projeto
    return allTasks.filter(task => String(task.project) === String(projectId));
  }
};
