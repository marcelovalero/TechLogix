import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScheduleTable } from './_components/schedule-table';
import { scheduleTasks } from '@/lib/schedule-data';

export default function SchedulePage() {
  return (
    <>
      <PageHeader title="Cronograma" navId="schedule" />
      <Card>
        <CardHeader>
          <CardTitle>Cronograma do Projeto</CardTitle>
        </CardHeader>
        <CardContent>
          <ScheduleTable data={scheduleTasks} />
        </CardContent>
      </Card>
    </>
  );
}
