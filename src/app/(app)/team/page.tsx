'use client';

import * as React from 'react';
import { PlusCircle, Users, Building } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TeamTable } from './_components/team-table';
import { teamMembers } from '@/lib/data';

export default function TeamPage() {
  const [filter, setFilter] = React.useState<'all' | 'internal'>('all');

  const filteredMembers = React.useMemo(() => {
    if (filter === 'internal') {
      return teamMembers.filter(m => m.company === 'Berton Engenharia');
    }
    return teamMembers;
  }, [filter]);

  return (
    <>
      <PageHeader title="Equipe" navId="team">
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
            <Button size="sm">
                <PlusCircle className="mr-2" />
                Add Member
            </Button>
        </div>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Membros da Equipe</CardTitle>
        </CardHeader>
        <CardContent>
          <TeamTable data={filteredMembers} />
        </CardContent>
      </Card>
    </>
  );
}
