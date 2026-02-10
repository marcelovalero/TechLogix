'use client';
import { SvgLogo } from '@/components/app/logo';
import { Award } from 'lucide-react';
import React, { forwardRef } from 'react';

interface CertificateTemplateProps {
  userName: string;
  courseName: string;
  instructorName: string;
  completionDate: string;
  certificateId: string;
}

export const CertificateTemplate = forwardRef<HTMLDivElement, CertificateTemplateProps>(
  ({ userName, courseName, instructorName, completionDate, certificateId }, ref) => {
    return (
      <div
        ref={ref}
        id="certificate-to-print"
        className="w-[842px] h-[595px] p-12 bg-card text-card-foreground flex flex-col justify-between font-body border-4 border-primary/50"
      >
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="w-48">
            <SvgLogo />
          </div>
          <div className="text-right">
            <h2 className="text-2xl font-bold font-headline text-primary">Universidade Berton</h2>
            <p className="text-sm text-muted-foreground">Programa de Desenvolvimento Contínuo</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="text-center">
          <p className="text-lg mb-2">Certificamos que</p>
          <h1 className="text-5xl font-bold font-headline text-primary mb-4">{userName}</h1>
          <p className="text-lg mb-2">concluiu com sucesso o treinamento de</p>
          <h2 className="text-3xl font-bold">{courseName}</h2>
          <p className="text-md mt-4 text-muted-foreground">
            Curso ministrado por <span className="font-semibold text-foreground">{instructorName}</span>, concluído em {completionDate}.
          </p>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-end">
          <div className="text-xs text-muted-foreground">
            <p>ID do Certificado: {certificateId}</p>
            <p>A validade deste certificado pode ser verificada internamente.</p>
          </div>
          <div className="flex flex-col items-center">
            <Award className="w-20 h-20 text-primary/80" />
            <p className="text-sm font-semibold">Selo de Conclusão</p>
          </div>
        </div>
      </div>
    );
  }
);

CertificateTemplate.displayName = 'CertificateTemplate';
