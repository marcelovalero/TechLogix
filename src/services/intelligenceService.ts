import type { Task } from '@/lib/types';

export const intelligenceService = {
  findSimilarItems: async (projectId: string, newText: string, allLogs: Task[]): Promise<Task[]> => {
    // Normalização para comparação simples (enquanto não usamos Vector Search)
    const normalize = (str: string) => str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (!newText || !newText.trim()) return [];

    const words = normalize(newText).split(' ').filter(w => w.length > 3);
    if (words.length === 0) return [];
    
    return allLogs.filter(log => {
      if (log.project !== projectId) return false;
      const logText = normalize(log.subject + ' ' + (log.summary || ''));
      // Retorna logs que contenham pelo menos 2 palavras-chave idênticas
      const matches = words.filter(word => logText.includes(word));
      return matches.length >= 2;
    });
  }
};
