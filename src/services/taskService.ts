import { storageService } from './storageService';
import type { Task, EntityId, UserRole, TeamMember } from '@/lib/types';
import { teamMembers as initialTeamMembers } from '@/lib/data';
import { dataAdapter } from './dataAdapter';

export const taskService = {
  getTasksByProject: async (projectId: EntityId, userId: EntityId, role: UserRole): Promise<Task[]> => {
    // 1. Busca as tarefas da obra específica através do adaptador
    const projectTasks = await dataAdapter.fetchTasks(projectId);

    // 2. Filtro de Role: Se não for Gestor/Admin, vê apenas o que lhe foi atribuído
    if (role === 'Admin' || role === 'Gestor de Projetos' || role === 'Gestor de Obra') {
      return projectTasks;
    }
    
    return projectTasks.filter(t => 
      t.responsibles.includes(userId) || 
      (t.assignees && t.assignees.some(a => a.member.id === userId))
    );
  }
};
