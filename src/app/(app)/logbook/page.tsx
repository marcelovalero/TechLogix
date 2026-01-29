import { PlusCircle } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LogbookTable } from './_components/logbook-table';
import { logEntries } from '@/lib/data';

export default function LogbookPage() {
  return (
    <>
      <PageHeader title="Diário de Bordo" navId="logbook">
        <Button>
          <PlusCircle className="mr-2" />
          Add Entry
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Todas as Inscrições</CardTitle>
        </CardHeader>
        <CardContent>
          <LogbookTable data={logEntries} />
        </CardContent>
      </Card>
    </>
  );
}
