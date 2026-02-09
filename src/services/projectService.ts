import { storageService } from './storageService';
import type { PortfolioProject, UserRole, EntityId } from '@/lib/types';
import { portfolioProjects as initialProjects } from '@/lib/portfolio-data';

// This is the simplified type from the user's seed script.
type SimpleProject = {
  id: string;
  name: string;
  client: string;
  status: string;
  teamMemberIds: string[];
}

export const projectService = {
  // Retorna apenas os projetos que o utilizador tem permissão para ver
  getProjectsByUser: (userId: EntityId, role: UserRole): Partial<PortfolioProject & { client: string }>[] => {
    // The user's script seeds 'projects'. Let's use that as the primary source.
    const seededProjects = storageService.get<SimpleProject[]>('projects');

    let allProjects: Partial<PortfolioProject & { client: string }>[];

    if (seededProjects) {
        // If seeded data exists, use it. Map it to the structure needed for the views.
        allProjects = seededProjects.map(p => ({
            id: p.id,
            projectName: p.name, // Map 'name' to 'projectName'
            teamMemberIds: p.teamMemberIds,
            client: p.client,
        }));
    } else {
        // Fallback to the original portfolio projects if no seed is found
        allProjects = storageService.get<PortfolioProject[]>('portfolioProjectsData') || initialProjects;
    }

    // 1. ADMIN e GESTORES: Ver tudo (Governança Total)
    if (role === 'Admin' || role === 'Gestor de Projetos' || role === 'Gestor de Obra') {
      return allProjects;
    }

    // 2. OBRA / PROJETOS: Ver apenas onde está alocado
    // Filtra projetos onde o userId está presente no array teamMemberIds
    return allProjects.filter(project => 
      project.teamMemberIds && project.teamMemberIds.includes(userId)
    );
  },

  // Vincula um membro a um projeto (Ação de Gestor)
  assignMemberToProject: (projectId: EntityId, userId: EntityId) => {
    // This function should be updated if used, to handle both data sources.
    // For now, focusing on the get operation.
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
