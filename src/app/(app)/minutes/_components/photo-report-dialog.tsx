'use client';

import * as React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { PhotoReportView } from './photo-report-view';
import type { Task } from '@/lib/types';
import { teamMembers } from '@/lib/data';

interface PhotoReportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: { name: string; client: string };
  tasks: Task[];
}

export function PhotoReportDialog({ open, onOpenChange, project, tasks }: PhotoReportDialogProps) {
  
  const handlePrint = () => {
    // This uses the @media print styles in globals.css
    window.print();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0" id="photo-report-dialog-content">
        <div id="report-to-print">
            <PhotoReportView project={project} tasks={tasks} />
        </div>
        <DialogFooter className="p-4 border-t print:hidden">
            <DialogClose asChild>
                <Button variant="outline">Fechar</Button>
            </DialogClose>
            <Button onClick={handlePrint}>
                <Download className="mr-2" />
                Imprimir / Salvar como PDF
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
