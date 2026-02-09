import { storageService } from './storageService';
import type { Task, SuggestedTask, EntityId } from '@/lib/types';
import { createTaskFromSuggestion } from '@/lib/meeting-utils';

export const meetingService = {
  approveSuggestedTasks: (projectId: string, minuteId: string, selectedSuggestions: SuggestedTask[]): void => {
    const existingTasks = storageService.get<Task[]>('tasksData') || [];
    
    const formattedTasks: Task[] = selectedSuggestions.map(s => 
        createTaskFromSuggestion(s, projectId, undefined, minuteId)
    );

    storageService.save('tasksData', [...formattedTasks, ...existingTasks]);
  },
};
