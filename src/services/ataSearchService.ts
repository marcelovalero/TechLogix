import { storageService } from './storageService';
import type { Task, EntityId } from '@/lib/types';

export const ataSearchService = {
  searchDecisions: (query: string, projectId: string): Task[] => {
    const tasks = storageService.get<Task[]>('tasks') || [];
    if (!query.trim()) {
        return tasks.filter(t => t.project === projectId && t.origin === 'ata');
    }
    const searchLower = query.toLowerCase();

    // Filtra apenas o que veio de atas desta obra e contém o termo
    return tasks.filter(t => 
      t.project === projectId && 
      t.origin === 'ata' && 
      (t.subject.toLowerCase().includes(searchLower) || 
       (t.summary && t.summary.toLowerCase().includes(searchLower)))
    );
  }
};
