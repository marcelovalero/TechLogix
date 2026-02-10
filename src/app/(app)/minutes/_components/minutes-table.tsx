'use client';

import { useState } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from '@/components/ui/button';
import { Eye, Pencil, Trash2, Download, History, FileCheck, Clock, FileText } from 'lucide-react';
import type { Ata, AtaStatus } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';


const generateAtaPDF = (ata: Ata) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    // 1. Cabeçalho de Governança
    doc.setFontSize(18);
    doc.setTextColor(40);
    doc.text("ATA DE REUNIÃO E GOVERNANÇA", pageWidth / 2, 20, { align: 'center' });
    
    doc.setFontSize(10);
    doc.text(`Obra: ${ata.project}`, 14, 30);
    doc.text(`Data da Emissão: ${new Date().toLocaleDateString('pt-BR')}`, 14, 35);
    doc.line(14, 40, pageWidth - 14, 40); // Linha divisória

    // 2. Conteúdo da Ata (Texto Revisado pela IA)
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("1. RESUMO DA ATA", 14, 50);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    const splitText = doc.splitTextToSize(ata.contentOfficial || 'N/A', pageWidth - 28);
    doc.text(splitText, 14, 60);

    // 3. Tabela de Pendências e Tarefas (Crítico para Autodoc)
    const finalY = (doc as any).lastAutoTable?.finalY || (doc.getTextDimensions(splitText).h + 70); // Posição após o texto
    
    if(ata.suggestedTasks && ata.suggestedTasks.length > 0) {
        doc.setFont("helvetica", "bold");
        doc.text("2. REGISTRO DE PENDÊNCIAS E TAREFAS", 14, finalY);

        autoTable(doc, {
            startY: finalY + 5,
            head: [['Tarefa', 'Responsável', 'Prioridade']],
            body: ata.suggestedTasks.map(t => [
                t.title, 
                t.assignee || 'Não definido', 
                t.priority
            ]),
            headStyles: { fillColor: [41, 128, 185] }, // Azul corporativo
            theme: 'striped'
        });
    }

    // 4. Rodapé de Assinatura
    const pageHeight = doc.internal.pageSize.getHeight();
    doc.setFontSize(9);
    doc.text("Documento gerado para fins de registro e governança.", 14, pageHeight - 20);
    doc.line(14, pageHeight - 15, 60, pageHeight - 15);
    doc.text("Assinatura do Responsável", 14, pageHeight - 10);

    // Salvar o arquivo
    doc.save(`Ata_${ata.project.replace(/\s/g, '_')}_${ata.date}.pdf`);
};


interface MinutesTableProps {
  data: Ata[];
  onView: (item: Ata) => void;
  onEdit: (item: Ata) => void;
  onDelete: (itemId: string) => void;
}

export function MinutesTable({ data, onView, onEdit, onDelete }: MinutesTableProps) {
  const [itemToDelete, setItemToDelete] = useState<Ata | null>(null);
  const { toast } = useToast();

  const handleDownload = (ata: Ata) => {
    generateAtaPDF(ata);
    toast({
        title: "PDF Gerado",
        description: `O PDF para a ata "${ata.subject}" foi gerado.`
    })
  }

  return (
    <>
      <div className="rounded-md border border-border/50 bg-card overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[45%] text-muted-foreground font-bold py-4 text-xs uppercase tracking-wider">Identificação da Ata</TableHead>
              <TableHead className="text-muted-foreground font-bold text-xs uppercase tracking-wider">Curadoria</TableHead>
              <TableHead className="text-muted-foreground font-bold text-xs uppercase tracking-wider">Status Autodoc</TableHead>
              <TableHead className="text-right text-muted-foreground font-bold text-xs uppercase tracking-wider">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item) => {
              const statusAutodoc = item.status === 'Concluído' ? 'concluido' : 'pendente';
              const curador = item.isGenerated ? 'Berta AI' : (item.responsibles[0] || 'N/A');

              return (
              <TableRow key={item.id} className="group hover:bg-muted/30 transition-colors border-b-border/20">
                
                <TableCell className="p-4">
                  <div className="flex items-center gap-3">
                    <div className={cn("p-2 rounded-md transition-colors", statusAutodoc === 'concluido' ? 'bg-green-500/10 text-green-500' : 'bg-secondary/80 text-secondary-foreground' )}>
                      <FileText size={18} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-foreground/90 group-hover:underline cursor-pointer" onClick={() => onView(item)}>
                        {item.subject}
                      </span>
                      <span className="text-[10px] text-muted-foreground font-bold flex items-center gap-1.5 mt-0.5">
                        <History size={10} /> {new Date(item.date).toLocaleDateString('pt-BR')} • {item.isGenerated ? 'Revisão IA' : 'Manual'}
                      </span>
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-sm text-foreground/80 font-medium">{curador}</span>
                    {item.isGenerated && <span className="text-[10px] text-muted-foreground italic">Revisado via IA</span>}
                  </div>
                </TableCell>
                
                <TableCell>
                  <div className={cn('inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold', 
                    statusAutodoc === 'concluido' 
                      ? 'bg-health-good/20 text-health-good-foreground' 
                      : 'bg-yellow-500/10 text-yellow-500'
                  )}>
                    {statusAutodoc === 'concluido' ? <FileCheck size={12}/> : <Clock size={12}/>}
                    {statusAutodoc === 'concluido' ? 'Concluído' : 'Pendente'}
                  </div>
                </TableCell>
                
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" title="Visualizar" onClick={() => onView(item)}>
                      <Eye size={16} />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" title="Editar" onClick={() => onEdit(item)}>
                      <Pencil size={16} />
                    </Button>
                     <Button variant="ghost" size="icon" className="h-8 w-8 text-primary" title="Baixar PDF para Autodoc" onClick={() => handleDownload(item)}>
                      <Download size={16} />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" title="Excluir" onClick={() => setItemToDelete(item)}>
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )})}
          </TableBody>
        </Table>
      </div>
      
      <AlertDialog open={!!itemToDelete} onOpenChange={(open) => !open && setItemToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita e excluirá permanentemente o registro da ata: "{itemToDelete?.subject}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                if (itemToDelete) {
                  onDelete(itemToDelete.id);
                  setItemToDelete(null);
                }
              }}
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
