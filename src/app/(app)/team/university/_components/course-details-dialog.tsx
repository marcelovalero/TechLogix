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
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Course, UserProgress, TeamMember } from '@/lib/types';
import { CheckCircle, Circle, Download, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { CertificateTemplate } from './certificate-template';
import { teamMembers } from '@/lib/data';

// Mock current user
const currentUser: TeamMember = teamMembers.find(m => m.id === 'TM02') ?? teamMembers[0];

interface CourseDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  course: Course | null;
  progress: UserProgress | undefined;
  onProgressChange: (courseId: string, status: 'in-progress' | 'completed') => void;
}

export function CourseDetailsDialog({ open, onOpenChange, course, progress, onProgressChange }: CourseDetailsDialogProps) {
  const { toast } = useToast();
  const certificateRef = React.useRef<HTMLDivElement>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = React.useState(false);
  
  if (!course) return null;

  const isCompleted = progress?.status === 'completed';
  const isInProgress = progress?.status === 'in-progress';

  const handleStartCourse = () => {
    onProgressChange(course.id, 'in-progress');
    toast({ title: 'Curso iniciado!', description: `Você começou o curso "${course.title}".` });
  };
  
  const handleCompleteCourse = () => {
    onProgressChange(course.id, 'completed');
    toast({ title: 'Parabéns!', description: `Você concluiu o curso "${course.title}".` });
  };

  const handleDownloadCertificate = async () => {
    if (!certificateRef.current) return;
    setIsGeneratingPdf(true);

    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2, // Aumenta a resolução para melhor qualidade
        backgroundColor: null, // Usa o fundo do elemento
      });
      const imgData = canvas.toDataURL('image/png');

      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [842, 595],
      });

      pdf.addImage(imgData, 'PNG', 0, 0, 842, 595);
      pdf.save(`Certificado_${course.title.replace(/\s+/g, '_')}_${currentUser.name.replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast({
        variant: "destructive",
        title: "Erro ao gerar PDF",
        description: "Não foi possível criar o certificado. Tente novamente."
      });
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold font-headline text-primary">{course.title}</DialogTitle>
            <DialogDescription>
              Ministrado por <span className="text-foreground font-medium">{course.instructor}</span>
            </DialogDescription>
            <div className="flex flex-wrap gap-2 pt-2">
              {course.tags.map(tag => (
                <Badge key={tag} variant="secondary">{tag}</Badge>
              ))}
            </div>
          </DialogHeader>

          <div className="py-4 space-y-4">
             <p className="text-muted-foreground">{course.description || "Descrição do curso não disponível."}</p>
             <div>
                <h4 className="font-semibold mb-2">Status do Curso</h4>
                <div className="flex items-center gap-2">
                    {isCompleted ? <CheckCircle className="w-5 h-5 text-green-500"/> : <Circle className="w-5 h-5 text-muted-foreground"/>}
                    <p className="font-medium">{isCompleted ? `Concluído em ${format(new Date(progress.completionDate!), 'dd/MM/yyyy')}` : (isInProgress ? 'Em Andamento' : 'Não Iniciado')}</p>
                </div>
             </div>
          </div>
          
          <DialogFooter>
            {!isCompleted && !isInProgress && <Button onClick={handleStartCourse}>Iniciar Curso</Button>}
            {isInProgress && <Button onClick={handleCompleteCourse}>Marcar como Concluído</Button>}
            {isCompleted && (
              <Button onClick={handleDownloadCertificate} disabled={isGeneratingPdf}>
                {isGeneratingPdf ? <Loader2 className="mr-2 animate-spin" /> : <Download className="mr-2" />}
                {isGeneratingPdf ? 'Gerando...' : 'Baixar Certificado'}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* Hidden element for PDF generation */}
      <div className="absolute -z-10 -left-[10000px] top-0">
        {isCompleted && progress && (
          <CertificateTemplate
            ref={certificateRef}
            userName={currentUser.name}
            courseName={course.title}
            instructorName={course.instructor}
            completionDate={format(new Date(progress.completionDate!), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
            certificateId={progress.certificateId!}
          />
        )}
      </div>
    </>
  );
}
