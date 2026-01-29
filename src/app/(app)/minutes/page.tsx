import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MinutesTable } from './_components/minutes-table';
import { atas } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { PlusCircle, Filter } from 'lucide-react';


export default function MinutesPage() {
  return (
    <>
      <PageHeader title="Atas de Reunião" navId="minutes">
        <div className="flex items-center gap-2">
            <Button variant="outline">
                <Filter className="mr-2"/>
                Filtrar
            </Button>
            <Button>
                <PlusCircle className="mr-2" />
                Nova Ata
            </Button>
        </div>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Registros das Atas</CardTitle>
          <CardDescription>
            Aqui estão todos os pontos discutidos e registrados nas atas de reunião.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MinutesTable data={atas} />
        </CardContent>
      </Card>
    </>
  );
}
