'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import type { PortfolioProject, TeamMember } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Award, ChevronDown } from 'lucide-react';
import { teamMembers } from '@/lib/data';

interface EditProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: PortfolioProject | null;
  onSave: (project: PortfolioProject) => void;
}

const defaultProject: Omit<PortfolioProject, 'id' | 'imageUrl' | 'imageHint'> = {
  projectName: '',
  description: '',
  category: '',
  teamMemberIds: [],
  clientTestimonial: '',
  clientAuthor: '',
};

export function EditProjectDialog({ open, onOpenChange, project, onSave }: EditProjectDialogProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState(defaultProject);

  useEffect(() => {
    if (open) {
      if (project) {
        setFormData(project);
      } else {
        setFormData(defaultProject);
      }
    }
  }, [project, open]);

  const handleChange = (field: keyof typeof defaultProject, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };
  
  const handleTeamMemberChange = (memberId: string) => {
    setFormData(prev => {
        const currentIds = prev.teamMemberIds || [];
        const newIds = currentIds.includes(memberId)
            ? currentIds.filter((id) => id !== memberId)
            : [...currentIds, memberId];
        return { ...prev, teamMemberIds: newIds };
    });
  };

  const handleSave = () => {
    if (!formData.projectName || !formData.category) {
      toast({
        variant: 'destructive',
        title: 'Campos obrigatórios',
        description: 'Por favor, preencha o Nome e a Categoria do projeto.',
      });
      return;
    }

    const newProject: PortfolioProject = {
      ...formData,
      id: project?.id || `PROJ-${Date.now()}`,
      imageUrl: project?.imageUrl || 'https://picsum.photos/seed/new-project/600/400',
      imageHint: project?.imageHint || 'building project'
    };
    onSave(newProject);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Award className="w-6 h-6 text-primary" />
            {project ? 'Editar Projeto do Portfólio' : 'Adicionar Novo Projeto'}
          </DialogTitle>
          <DialogDescription>
            Preencha os detalhes do projeto para exibi-lo no mural de realizações.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto pr-4">
            <div className="space-y-2">
              <Label htmlFor="projectName">Nome do Projeto</Label>
              <Input id="projectName" value={formData.projectName} onChange={(e) => handleChange('projectName', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Categoria</Label>
              <Input id="category" value={formData.category} onChange={(e) => handleChange('category', e.target.value)} placeholder="Ex: Edificação Corporativa"/>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Descrição</Label>
              <Textarea id="description" value={formData.description} onChange={(e) => handleChange('description', e.target.value)} className="h-24"/>
            </div>

            <div className="space-y-2">
                <Label>Equipe Envolvida</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-between font-normal">
                      <span className='truncate pr-2'>
                        {formData.teamMemberIds && formData.teamMemberIds.length > 0
                          ? `${formData.teamMemberIds.length} membro(s) selecionado(s)`
                          : 'Selecionar membros...'}
                      </span>
                      <ChevronDown className="h-4 w-4 opacity-50 flex-shrink-0" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                    <ScrollArea className="h-60">
                      <div className="p-4 space-y-2">
                        {teamMembers.map((member) => (
                          <div key={member.id} className="flex items-center space-x-2">
                            <Checkbox id={`member-${member.id}`} checked={formData.teamMemberIds?.includes(member.id)} onCheckedChange={() => handleTeamMemberChange(member.id)}/>
                            <Label htmlFor={`member-${member.id}`} className="font-normal cursor-pointer w-full">{member.name}</Label>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </PopoverContent>
                </Popover>
            </div>

            <div className="space-y-2">
              <Label htmlFor="clientTestimonial">Depoimento do Cliente (Opcional)</Label>
              <Textarea id="clientTestimonial" value={formData.clientTestimonial || ''} onChange={(e) => handleChange('clientTestimonial', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="clientAuthor">Autor do Depoimento (Opcional)</Label>
              <Input id="clientAuthor" value={formData.clientAuthor || ''} onChange={(e) => handleChange('clientAuthor', e.target.value)} placeholder="Ex: Nome, Cargo, Empresa"/>
            </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">Cancelar</Button>
          </DialogClose>
          <Button type="button" onClick={handleSave}>Salvar Projeto</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
