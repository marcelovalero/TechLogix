'use client';

import * as React from 'react';
import { PlusCircle } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LogbookTable } from './_components/logbook-table';
import { logEntries as initialLogEntries } from '@/lib/data';
import { EditLogEntryDialog } from './_components/edit-log-entry-dialog';
import type { LogEntry } from '@/lib/types';

export default function LogbookPage() {
  const [entries, setEntries] = React.useState<LogEntry[]>(initialLogEntries);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [selectedEntry, setSelectedEntry] = React.useState<LogEntry | null>(null);

  const handleOpenDialog = (entry: LogEntry | null = null) => {
    setSelectedEntry(entry);
    setIsDialogOpen(true);
  };

  const handleSaveEntry = (entry: LogEntry) => {
    setEntries(prev => {
      const exists = prev.some(e => e.id === entry.id);
      if (exists) {
        return prev.map(e => (e.id === entry.id ? entry : e));
      }
      return [entry, ...prev].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    });
  };

  return (
    <>
      <PageHeader title="Diário de Obra" navId="logbook">
        <Button onClick={() => handleOpenDialog()}>
          <PlusCircle className="mr-2" />
          Adicionar Apontamento
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Todos os Apontamentos</CardTitle>
        </CardHeader>
        <CardContent>
          <LogbookTable data={entries} onEdit={handleOpenDialog} />
        </CardContent>
      </Card>
      <EditLogEntryDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        entry={selectedEntry}
        onSave={handleSaveEntry}
      />
    </>
  );
}
