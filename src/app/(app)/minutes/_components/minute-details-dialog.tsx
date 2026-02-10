'use client';

import { useState } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import type { Ata } from '@/lib/types';
import { BotIcon } from '@/components/icons/bot-icon';
import { Button } from '@/components/ui/button';
import { Download, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { HelperTooltip } from '@/components/ui/helper-tooltip';

interface MinuteDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  minute: Ata | null;
}

export function MinuteDetailsDialog({ open, onOpenChange, minute }: MinuteDetailsDialogProps) {
  const { toast } = useToast();
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const handleDownloadPdf = async () => {
    if (!minute) return;
    setIsGeneratingPdf(true);

    try {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();

      // Header
      doc.setFontSize(18);
      doc.setTextColor(41, 59, 95); // #293B5F
      doc.text("ATA DE REUNIÃO E GOVERNANÇA", pageWidth / 2, 20, { align: 'center' });
      
      doc.setFontSize(10);
      doc.setTextColor(100);
      doc.text(`Projeto: ${minute.project}`, 14, 30);
      doc.text(`Data da Reunião: ${new Date(minute.date).toLocaleDateString('pt-BR')}`, 14, 35);
      doc.text(`ID do Documento: ${minute.id}`, pageWidth - 14, 30, { align: 'right' });
      doc.line(14, 40, pageWidth - 14, 40);

      // Body Content
      doc.setFontSize(12);
      doc.setTextColor(40);
      doc.setFont("helvetica", "bold");
      doc.text("1. RESUMO DA ATA", 14, 50);
      
      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      const splitText = doc.splitTextToSize(minute.contentOfficial || 'Nenhum resumo fornecido.', pageWidth - 28);
      doc.text(splitText, 14, 60);
      let finalY = doc.getTextDimensions(splitText).h + 60;

      // Tasks Table
      if (minute.suggestedTasks && minute.suggestedTasks.length > 0) {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(12);
        
        // Check if there is enough space, otherwise add a new page
        if (finalY + 30 > pageHeight) {
            doc.addPage();
            finalY = 20;
        }
        
        doc.text("2. TAREFAS E PENDÊNCIAS REGISTRADAS", 14, finalY + 10);

        autoTable(doc, {
          startY: finalY + 15,
          head: [['Tarefa', 'Responsável', 'Prioridade']],
          body: minute.suggestedTasks.map(t => [
            t.title,
            t.assignee,
            t.priority,
          ]),
          headStyles: { fillColor: [41, 128, 185] }, // #293B5F
          theme: 'striped',
        });
      }
      
      // Footer
      doc.setFontSize(9);
      doc.setTextColor(150);
      doc.text("Documento gerado pelo Sistema Berton para fins de registro e governança.", 14, pageHeight - 20);
      doc.line(14, pageHeight - 15, 60, pageHeight - 15);
      doc.text("Assinatura do Responsável", 14, pageHeight - 10);

      doc.save(`Ata_${minute.project.replace(/\s+/g, '_')}_${minute.date}.pdf`);

    } catch (error) {
      console.error("Error generating PDF:", error);
      toast({
        variant: "destructive",
        title: "Erro ao gerar PDF",
        description: "Não foi possível criar o documento da ata. Tente novamente."
      });
    } finally {
      setIsGeneratingPdf(false);
    }
  };


  if (!minute) return null;

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold font-headline text-primary flex items-center gap-2">
              {minute.isGenerated && <BotIcon className="w-6 h-6" />}
              {minute.subject}
            </DialogTitle>
            <DialogDescription>
              No projeto <span className="text-foreground">{minute.project}</span> • Disciplina: <span className="text-foreground">{minute.discipline.join(', ')}</span>
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-3 gap-6 mt-4 text-sm max-h-[60vh] overflow-y-auto pr-4">
              <div className="col-span-3 space-y-6">
                  {minute.contentOfficial && (
                      <div>
                          <h4 className="font-semibold mb-2">Resumo</h4>
                          <div className="prose prose-sm prose-invert max-w-none text-muted-foreground whitespace-pre-wrap">{minute.contentOfficial}</div>
                      </div>
                  )}
                   {minute.hasStrategicAnalysis && minute.contentStrategic && (
                      <div className="mt-4">
                          <h4 className="font-semibold mb-2 text-primary">Análise Estratégica (Uso Interno)</h4>
                          <div className="prose prose-sm prose-invert max-w-none whitespace-pre-wrap bg-secondary/30 p-3 rounded-md border border-border/50 text-muted-foreground">{minute.contentStrategic}</div>
                      </div>
                  )}
              </div>
              <div className="col-span-1 space-y-6">
                  <div>
                      <h4 className="font-semibold mb-2 text-muted-foreground">Status</h4>
                      <Badge variant={minute.status === 'Concluído' ? 'secondary' : 'default'}>{minute.status}</Badge>
                  </div>
                  <div>
                      <h4 className="font-semibold mb-2 text-muted-foreground">Responsáveis</h4>
                       <p className="text-foreground">{minute.responsibles.join(', ')}</p>
                  </div>
              </div>
          </div>
          <DialogFooter className="mt-4">
            <div className="flex items-center gap-2">
              <Button onClick={handleDownloadPdf} disabled={isGeneratingPdf}>
                {isGeneratingPdf ? <Loader2 className="mr-2 animate-spin" /> : <Download className="mr-2" />}
                {isGeneratingPdf ? 'Gerando...' : 'Exportar para Autodoc (PDF)'}
              </Button>
              <HelperTooltip content="Gera um documento formatado para subida em plataformas de gestão como Autodoc." />
            </div>
            <DialogClose asChild>
                <Button variant="outline">Fechar</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
