import { storageService } from './storageService';
import type { Task, SuggestedTask, EntityId } from '@/lib/types';
import { createTaskFromSuggestion } from '@/lib/meeting-utils';
import { dataAdapter } from './dataAdapter';

export const meetingService = {
  approveSuggestedTasks: (projectId: string, minuteId: string, selectedSuggestions: SuggestedTask[]): void => {
    const formattedTasks: Task[] = selectedSuggestions.map(s => 
        createTaskFromSuggestion(s, projectId, undefined, minuteId)
    );

    // Usa o dataAdapter para salvar as tarefas, abstraindo a camada de persistência
    dataAdapter.saveTasks(formattedTasks);
  },
};
