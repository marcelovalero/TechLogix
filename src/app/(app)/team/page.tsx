import { PlusCircle } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TeamTable } from './_components/team-table';
import { teamMembers } from '@/lib/data';

export default function TeamPage() {
  return (
    <>
      <PageHeader title="Equipe" navId="team">
        <Button>
          <PlusCircle className="mr-2" />
          Add Member
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Membros da Equipe</CardTitle>
        </CardHeader>
        <CardContent>
          <TeamTable data={teamMembers} />
        </CardContent>
      </Card>
    </>
  );
}
