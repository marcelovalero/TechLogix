'use client';

import * as React from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import type { PortfolioProject, TeamMember } from '@/lib/types';
import { teamMembers } from '@/lib/data';
import { Users, Edit, Trash2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ProjectDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: PortfolioProject | null;
  onEdit: (project: PortfolioProject) => void;
  onDelete: (projectId: string) => void;
  canManage: boolean;
}

export function ProjectDetailsDialog({ open, onOpenChange, project, onEdit, onDelete, canManage }: ProjectDetailsDialogProps) {
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = React.useState(false);

  if (!project) return null;

  const participatingMembers = teamMembers.filter(member => project.teamMemberIds.includes(member.id));

  const handleEdit = () => {
    onOpenChange(false); // Close details to open edit
    onEdit(project);
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl h-[90vh] flex flex-col p-0">
          <ScrollArea className="flex-1">
            <div className="relative h-80 w-full">
              <Image 
                src={project.imageUrl} 
                alt={project.projectName} 
                data-ai-hint={project.imageHint}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            </div>

            <div className="p-8 -mt-20 relative z-10">
              <DialogHeader className="mb-8">
                <DialogTitle className="text-4xl font-bold font-headline text-primary">{project.projectName}</DialogTitle>
                <DialogDescription>{project.category}</DialogDescription>
              </DialogHeader>

              <div className="space-y-8">
                {project.clientTestimonial && (
                  <blockquote className="border-l-4 border-primary pl-6 italic text-lg text-muted-foreground">
                    "{project.clientTestimonial}"
                    <footer className="mt-4 text-base not-italic font-semibold text-foreground">
                      &mdash; {project.clientAuthor}
                    </footer>
                  </blockquote>
                )}

                <div>
                  <h3 className="font-semibold text-xl mb-4">Descrição do Projeto</h3>
                  <p className="text-muted-foreground whitespace-pre-wrap">{project.description}</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-xl mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary"/>
                    Equipe Envolvida
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {participatingMembers.map(member => (
                      <div key={member.id} className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={member.avatarUrl} alt={member.name} data-ai-hint={member.avatarHint} />
                          <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{member.name}</p>
                          <p className="text-xs text-muted-foreground">{member.function}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </ScrollArea>
          {canManage && (
            <DialogFooter className="p-4 border-t sticky bottom-0 bg-background/95">
              <Button variant="ghost" className="text-destructive hover:text-destructive" onClick={() => setIsDeleteAlertOpen(true)}>
                  <Trash2 className="mr-2" /> Excluir
              </Button>
              <Button variant="outline" onClick={handleEdit}>
                  <Edit className="mr-2" /> Editar Projeto
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
      
       <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita e excluirá permanentemente o projeto: "{project.projectName}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                  onDelete(project.id);
                  setIsDeleteAlertOpen(false);
              }}
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
