'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MinutesTable } from './_components/minutes-table';
import { atas as initialAtas } from '@/lib/data';
import type { Ata } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { PlusCircle, Filter } from 'lucide-react';
import { MinuteDetailsDialog } from './_components/minute-details-dialog';

export default function MinutesPage() {
  const [minutes, setMinutes] = React.useState<Ata[]>(initialAtas);
  const [selectedMinute, setSelectedMinute] = React.useState<Ata | null>(null);

  React.useEffect(() => {
    try {
      const storedMinutes = JSON.parse(localStorage.getItem('generatedMinutes') || '[]');
      // Avoid duplicates
      const allMinutes = [...initialAtas];
      const storedIds = new Set(allMinutes.map(m => m.id));
      for (const stored of storedMinutes) {
        if (!storedIds.has(stored.id)) {
          allMinutes.push(stored);
          storedIds.add(stored.id);
        }
      }
      setMinutes(allMinutes.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    } catch (e) {
      console.error("Failed to load minutes from localStorage", e);
      setMinutes(initialAtas);
    }
  }, []);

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
          <MinutesTable data={minutes} onViewMinute={setSelectedMinute} />
        </CardContent>
      </Card>
      <MinuteDetailsDialog 
        open={!!selectedMinute} 
        onOpenChange={(open) => !open && setSelectedMinute(null)}
        minute={selectedMinute}
      />
    </>
  );
}
