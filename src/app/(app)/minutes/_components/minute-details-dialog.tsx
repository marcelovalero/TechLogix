'use client';

import * as React from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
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
import { AtaPdfTemplate } from './ata-pdf-template';
import { useToast } from '@/hooks/use-toast';
import { HelperTooltip } from '@/components/ui/helper-tooltip';

interface MinuteDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  minute: Ata | null;
}

export function MinuteDetailsDialog({ open, onOpenChange, minute }: MinuteDetailsDialogProps) {
  const { toast } = useToast();
  const certificateRef = React.useRef<HTMLDivElement>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = React.useState(false);

  const handleDownloadCertificate = async () => {
    if (!certificateRef.current || !minute) return;
    setIsGeneratingPdf(true);

    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        backgroundColor: null,
      });
      const imgData = canvas.toDataURL('image/png');

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: 'a4',
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgProps = pdf.getImageProperties(imgData);
      const ratio = imgProps.height / imgProps.width;
      
      let imgHeight = pdfWidth * ratio;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
      heightLeft -= pdfHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
        heightLeft -= pdfHeight;
      }
      
      pdf.save(`Ata_${minute.project.replace(/\s+/g, '_')}_${minute.date}.pdf`);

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
                  {minute.summary && (
                      <div>
                          <h4 className="font-semibold mb-2">Resumo</h4>
                          <div className="prose prose-sm prose-invert max-w-none text-muted-foreground whitespace-pre-wrap">{minute.summary}</div>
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
              <Button onClick={handleDownloadCertificate} disabled={isGeneratingPdf}>
                {isGeneratingPdf ? <Loader2 className="mr-2 animate-spin" /> : <Download className="mr-2" />}
                {isGeneratingPdf ? 'Gerando...' : 'Exportar PDF'}
              </Button>
              <HelperTooltip content="Gera um documento formatado para subida em plataformas de gestão como Autodoc." />
            </div>
            <DialogClose asChild>
                <Button variant="outline">Fechar</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <div className="absolute -z-10 -left-[10000px] top-0 w-[800px]">
        {minute && (
          <AtaPdfTemplate
            ref={certificateRef}
            ata={minute}
          />
        )}
      </div>
    </>
  );
}
