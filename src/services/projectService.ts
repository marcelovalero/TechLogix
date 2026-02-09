// src/services/projectService.ts
import { storageService } from './storageService';
import type { PortfolioProject, UserRole, EntityId } from '@/lib/types';
import { portfolioProjects as initialProjects } from '@/lib/portfolio-data';

export const projectService = {
  // Retorna apenas os projetos que o utilizador tem permissão para ver
  getProjectsByUser: (userId: EntityId, role: UserRole): PortfolioProject[] => {
    const allProjects = storageService.get<PortfolioProject[]>('portfolioProjectsData') || initialProjects;

    // 1. ADMIN e GESTOR DE PROJETOS: Ver tudo (Governança Total)
    if (role === 'Admin' || role === 'Gestor de Projetos') {
      return allProjects;
    }

    // 2. OBRA / PROJETOS / GESTOR DE OBRA: Ver apenas onde está alocado
    // Filtra projetos onde o userId está presente no array teamMemberIds
    return allProjects.filter(project => 
      project.teamMemberIds.includes(userId)
    );
  },

  // Vincula um membro a um projeto (Ação de Gestor)
  assignMemberToProject: (projectId: EntityId, userId: EntityId) => {
    const projects = storageService.get<PortfolioProject[]>('portfolioProjectsData') || initialProjects;
    const updatedProjects = projects.map(p => {
      if (p.id === projectId && !p.teamMemberIds.includes(userId)) {
        return { ...p, teamMemberIds: [...p.teamMemberIds, userId] };
      }
      return p;
    });
    storageService.save('portfolioProjectsData', updatedProjects);
  }
};
