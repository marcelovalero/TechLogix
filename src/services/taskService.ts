import { storageService } from './storageService';
import type { Task, EntityId, UserRole, TeamMember } from '@/lib/types';
import { teamMembers as initialTeamMembers } from '@/lib/data';

export const taskService = {
  getTasksByProject: (projectId: EntityId, userId: EntityId, role: UserRole): Task[] => {
    // 1. Busca a fonte da verdade centralizada
    const allTasks = storageService.get<Task[]>('tasksData') || [];

    // 2. Filtro de Contexto: Apenas tarefas desta obra
    const projectTasks = allTasks.filter(t => String(t.project) === String(projectId));

    // 3. Filtro de Role: Se não for Gestor/Admin, vê apenas o que lhe foi atribuído
    if (role === 'Admin' || role === 'Gestor de Projetos' || role === 'Gestor de Obra') {
      return projectTasks;
    }
    
    const allMembers = storageService.get<TeamMember[]>('teamMembersData') || initialTeamMembers;
    const currentUser = allMembers.find(m => m.id === userId);

    return projectTasks.filter(t => 
      (currentUser && t.responsibles.includes(currentUser.name)) || 
      t.assignees.some(a => a.member.id === userId)
    );
  }
};
