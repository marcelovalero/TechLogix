import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FilePlus2 } from 'lucide-react';

export default function FormsPage() {
  return (
    <>
      <PageHeader title="Formulários" navId="quality" />
      <Card>
        <CardHeader>
          <CardTitle>Under Development</CardTitle>
          <CardDescription>This module is currently being built.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-64">
            <FilePlus2 className="w-16 h-16 mb-4" />
            <p>The Forms module will be available soon.</p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
