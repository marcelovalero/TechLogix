'use client';

import * as React from 'react';
import { PlusCircle, Users, Building } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { TeamTable } from './_components/team-table';
import { teamMembers as initialTeamMembers } from '@/lib/data';
import type { TeamMember } from '@/lib/types';
import { EditMemberDialog } from './_components/edit-member-dialog';
import { useToast } from '@/hooks/use-toast';
import { storageService } from '@/services/storageService';
import { WorkloadDashboard } from './_components/workload-dashboard';

export default function TeamPage() {
  const [teamMembers, setTeamMembers] = React.useState<TeamMember[]>(initialTeamMembers);
  const [filter, setFilter] = React.useState<'all' | 'internal'>('all');
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [memberToEdit, setMemberToEdit] = React.useState<TeamMember | null>(null);
  const { toast } = useToast();

  // Load state from localStorage on initial render
  React.useEffect(() => {
    const storedMembers = storageService.get<TeamMember[]>('teamMembersData');
    if (storedMembers) {
      setTeamMembers(storedMembers);
    }
  }, []);

  // Save state to localStorage whenever it changes
  React.useEffect(() => {
    storageService.save('teamMembersData', teamMembers);
  }, [teamMembers]);


  const filteredMembers = React.useMemo(() => {
    if (filter === 'internal') {
      return teamMembers.filter(m => m.company === 'Berton Engenharia');
    }
    return teamMembers;
  }, [filter, teamMembers]);

  const handleOpenDialog = (member: TeamMember | null = null) => {
    setMemberToEdit(member);
    setIsDialogOpen(true);
  };

  const handleSaveMember = (member: TeamMember) => {
    setTeamMembers(prev => {
      const exists = prev.some(m => m.id === member.id);
      if (exists) {
        return prev.map(m => m.id === member.id ? member : m);
      }
      return [...prev, member];
    });
    toast({
        title: memberToEdit ? 'Membro Atualizado' : 'Membro Adicionado',
        description: `As informações de "${member.name}" foram salvas.`,
    });
  };

  return (
    <>
      <PageHeader title="Colaboradores" navId="team">
        <div className="flex items-center gap-2">
            <Button 
                variant={filter === 'all' ? 'default' : 'outline'}
                onClick={() => setFilter('all')}
                size="sm"
            >
                <Users className="mr-2"/>
                Todos os Membros
            </Button>
            <Button 
                variant={filter === 'internal' ? 'default' : 'outline'}
                onClick={() => setFilter('internal')}
                size="sm"
            >
                <Building className="mr-2"/>
                Equipe Interna
            </Button>
            <Button size="sm" onClick={() => handleOpenDialog()}>
                <PlusCircle className="mr-2" />
                Adicionar Membro
            </Button>
        </div>
      </PageHeader>
      
      <div className="space-y-8">
        <WorkloadDashboard />
        
        <Card>
          <CardHeader>
            <CardTitle>Lista de Colaboradores</CardTitle>
            <CardDescription>Gerencie as informações de contato e permissões de cada membro.</CardDescription>
          </CardHeader>
          <CardContent>
            <TeamTable data={filteredMembers} onEdit={handleOpenDialog} />
          </CardContent>
        </Card>
      </div>

      <EditMemberDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        member={memberToEdit}
        onSave={handleSaveMember}
      />
    </>
  );
}
