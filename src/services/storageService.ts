// src/services/storageService.ts
import type { Task } from '@/lib/types';

export const storageService = {
  save: <T>(key: string, data: T): void => {
    if (typeof window === 'undefined') return;
    
    // Simula latência de rede em modo de desenvolvimento
    if (process.env.NODE_ENV === 'development') {
      console.log(`[STORAGE] Salvando em ${key}...`);
    }

    localStorage.setItem(`berton_${key}`, JSON.stringify(data));
  },

  get: <T>(key: string): T | null => {
    if (typeof window === 'undefined') return null;
    const item = localStorage.getItem(`berton_${key}`);
    return item ? JSON.parse(item) : null;
  },

  /** * Calcula a percentagem de uso do localStorage (aprox. 5MB)
   */
  getStorageUsage: () => {
    let total = 0;
    if (typeof window === 'undefined') return total;
    for (const key in localStorage) {
      if (Object.prototype.hasOwnProperty.call(localStorage, key)) {
        const item = localStorage.getItem(key);
        if (item) {
            total += (item.length * 2) / 1024 / 1024; // MB aproximado
        }
      }
    }
    return total; // Retorna em MB
  },

  /**
   * Remove imagens (Base64) de tarefas concluídas para libertar espaço,
   * mantendo apenas a descrição e metadados.
   */
  purgeOldAttachments: () => {
    const tasks = storageService.get<Task[]>('tasks') || [];
    
    const optimizedTasks = tasks.map(task => {
      // Se a tarefa está concluída há mais de 7 dias, removemos o Base64 pesado
      const isOld = new Date().getTime() - new Date(task.date).getTime() > 7 * 24 * 60 * 60 * 1000;
      
      if ((task.status === 'Concluído' || task.status === 'Arquivado') && isOld && task.attachments && task.attachments.length > 0) {
        return { ...task, attachments: [], note: "(Imagens removidas para otimização de espaço)" };
      }
      return task;
    });

    storageService.save('tasks', optimizedTasks);
    return "Limpeza concluída.";
  }
};
