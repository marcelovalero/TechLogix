'use client';

import { useRef, useState, forwardRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { reportService } from '@/services/reportService';
import type { EntityId } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { SvgLogo } from '@/components/app/logo';
import { cn } from '@/lib/utils';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Download, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ExecutiveReportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: EntityId;
}

const ReportView = forwardRef<HTMLDivElement, { projectId: EntityId }>(({ projectId }, ref) => {
    const data = reportService.getExecutiveSummary(projectId);

    if (!data) return <p>Carregando dados do relatório...</p>;

    return (
        <div ref={ref} className="bg-background text-foreground p-8 max-w-4xl mx-auto rounded-sm">
            <header className="flex justify-between items-start border-b pb-6 mb-6">
                <div className="w-40">
                    <SvgLogo />
                </div>
                <div className="text-right">
                    <h1 className="text-xl font-bold uppercase tracking-tighter">Relatório de Status Executivo</h1>
                    <p className="text-muted-foreground text-sm">Projeto: {data.projectName}</p>
                </div>
            </header>

            <section className="grid grid-cols-2 gap-8 mb-8">
                <div className="space-y-2">
                <h3 className="text-xs font-bold text-muted-foreground uppercase">Progresso Físico</h3>
                <div className="text-3xl font-bold">{data.progress.toFixed(1)}%</div>
                <Progress value={data.progress} className="h-2" />
                <p className="text-xs text-muted-foreground">{data.totalTasks} tarefas no total.</p>
                </div>
                <div className="space-y-2">
                <h3 className="text-xs font-bold text-muted-foreground uppercase">Saúde Financeira</h3>
                <div className={cn("text-3xl font-bold", data.financialHealth?.status === 'Saudável' ? 'text-green-500' : 'text-amber-500')}>
                    {data.financialHealth?.margin.toFixed(1)}% <span className="text-sm font-normal text-muted-foreground">Margem</span>
                </div>
                <p className="text-xs text-muted-foreground">Baseado no custo real vs. receita.</p>
                </div>
            </section>

            <section className="mb-8">
                <h3 className="text-xs font-bold text-muted-foreground uppercase mb-4">Últimas Decisões Críticas (Originadas de Atas)</h3>
                <div className="border rounded-lg overflow-hidden">
                {data.recentDecisions.length > 0 ? data.recentDecisions.map((decision, i) => (
                    <div key={i} className="p-3 border-b last:border-0 flex justify-between items-center text-sm">
                    <span className="truncate pr-4">{decision.subject}</span>
                    <span className="text-[10px] bg-secondary text-secondary-foreground px-2 py-1 rounded font-bold uppercase">{decision.status}</span>
                    </div>
                )) : <p className="text-center p-4 text-sm text-muted-foreground">Nenhuma decisão crítica de ata encontrada.</p>}
                </div>
            </section>

            <footer className="mt-12 pt-6 border-t flex justify-between items-center italic text-muted-foreground text-[10px]">
                <span>Documento gerado automaticamente pelo Sistema Berton</span>
                <span>ID de Auditoria: {Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
            </footer>
        </div>
    )
});
ReportView.displayName = "ReportView";


export function ExecutiveReportDialog({ open, onOpenChange, projectId }: ExecutiveReportDialogProps) {
    const reportRef = useRef<HTMLDivElement>(null);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleDownload = async () => {
        if (!reportRef.current) return;
        setIsLoading(true);
        try {
            const canvas = await html2canvas(reportRef.current, { scale: 2 });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            const imgWidth = canvas.width;
            const imgHeight = canvas.height;
            const ratio = imgWidth / imgHeight;
            const width = pdfWidth;
            const height = width / ratio;

            pdf.addImage(imgData, 'PNG', 0, 0, width, height > pdfHeight ? pdfHeight : height);
            pdf.save(`Relatorio_Executivo_${projectId}.pdf`);
             toast({
                title: "Relatório Gerado",
                description: "O PDF do relatório executivo foi baixado.",
            });
        } catch (error) {
            console.error("Failed to generate PDF", error);
            toast({
                variant: 'destructive',
                title: "Erro ao Gerar PDF",
                description: "Não foi possível criar o relatório. Tente novamente.",
            });
        } finally {
            setIsLoading(false);
        }
    };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0">
          <ReportView ref={reportRef} projectId={projectId} />
          <DialogFooter className="p-4 border-t">
              <Button variant="outline" onClick={handleDownload} disabled={isLoading}>
                  {isLoading ? <Loader2 className="mr-2 animate-spin"/> : <Download className="mr-2" />}
                  Baixar como PDF
              </Button>
            <DialogClose asChild>
              <Button variant="secondary">Fechar</Button>
            </DialogClose>
          </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
