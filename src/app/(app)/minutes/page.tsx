import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';

export default function MinutesPage() {
  return (
    <>
      <PageHeader title="Atas de Reunião" navId="minutes" />
      <Card>
        <CardHeader>
          <CardTitle>Under Development</CardTitle>
          <CardDescription>This module is currently being built.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-64">
            <FileText className="w-16 h-16 mb-4" />
            <p>The Meeting Minutes module will be available soon.</p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
