'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { portfolioProjects as initialProjects } from '@/lib/portfolio-data';
import type { PortfolioProject, TeamMember } from '@/lib/types';
import { ProjectCard } from './_components/project-card';
import { ProjectDetailsDialog } from './_components/project-details-dialog';
import { EditProjectDialog } from './_components/edit-project-dialog';
import { useToast } from '@/hooks/use-toast';
import { teamMembers } from '@/lib/data';
import { permissions } from '@/config/nav';

// Mock current user
const currentUser: TeamMember = teamMembers.find(m => m.id === 'TM02') ?? teamMembers[0];

export default function PortfolioPage() {
  const { toast } = useToast();
  const [projects, setProjects] = React.useState<PortfolioProject[]>(initialProjects);
  const [selectedProject, setSelectedProject] = React.useState<PortfolioProject | null>(null);
  const [projectToEdit, setProjectToEdit] = React.useState<PortfolioProject | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = React.useState(false);
    
  const canManage = permissions[currentUser.role]?.includes('ai-management'); // Use a permission that only managers/admins have

  // Load state from localStorage on initial render
  React.useEffect(() => {
    try {
      const storedProjects = localStorage.getItem('portfolioProjectsData');
      if (storedProjects) {
        setProjects(JSON.parse(storedProjects));
      }
    } catch (e) {
      console.error("Failed to load portfolio from localStorage", e);
    }
  }, []);

  // Save state to localStorage whenever it changes
  React.useEffect(() => {
    try {
      localStorage.setItem('portfolioProjectsData', JSON.stringify(projects));
    } catch (e) {
      console.error("Failed to save portfolio to localStorage", e);
    }
  }, [projects]);

  const handleOpenEditDialog = (project: PortfolioProject | null = null) => {
    setProjectToEdit(project);
    setIsEditDialogOpen(true);
  };

  const handleSaveProject = (project: PortfolioProject) => {
    setProjects(prev => {
      const exists = prev.some(p => p.id === project.id);
      if (exists) {
        return prev.map(p => (p.id === project.id ? project : p));
      }
      return [project, ...prev];
    });
    toast({
      title: projectToEdit ? 'Projeto Atualizado' : 'Projeto Adicionado',
      description: `O projeto "${project.projectName}" foi salvo com sucesso.`,
    });
  };

  const handleDeleteProject = (projectId: string) => {
    setProjects(prev => prev.filter(p => p.id !== projectId));
    toast({
        title: 'Projeto Excluído',
        description: 'O projeto foi removido do portfólio.',
    });
    // Close details dialog if it was open for the deleted project
    if (selectedProject && selectedProject.id === projectId) {
        setSelectedProject(null);
    }
  };

  return (
    <>
      <PageHeader title="Portfólio de Projetos" navId="institutional">
        {canManage && (
            <Button onClick={() => handleOpenEditDialog()}>
                <PlusCircle className="mr-2" />
                Adicionar Projeto
            </Button>
        )}
      </PageHeader>
      
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map(project => (
            <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
        ))}
      </div>

      <ProjectDetailsDialog
        open={!!selectedProject}
        onOpenChange={(open) => !open && setSelectedProject(null)}
        project={selectedProject}
        onEdit={handleOpenEditDialog}
        onDelete={handleDeleteProject}
        canManage={canManage}
      />

      <EditProjectDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        project={projectToEdit}
        onSave={handleSaveProject}
      />
    </>
  );
}
