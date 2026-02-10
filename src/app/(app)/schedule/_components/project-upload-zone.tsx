'use client';

import { useState, ChangeEvent } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, Loader2 } from 'lucide-react';
import { scheduleParser, ParsedSchedule } from '@/services/scheduleParser';

interface ProjectUploadZoneProps {
  onDataParsed: (data: ParsedSchedule) => void;
}

export function ProjectUploadZone({ onDataParsed }: ProjectUploadZoneProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileUpload = async (file: File) => {
    setIsProcessing(true);
    // 1. Extração de texto (simulada via componente de IA)
    // 2. Chamada ao scheduleParser
    setTimeout(() => {
      const mockData = scheduleParser.parseToSchema("texto extraído...");
      onDataParsed(mockData);
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="border-2 border-dashed border-border rounded-2xl p-10 bg-card/50 text-center">
      <div className="mb-4 text-4xl inline-block p-4 bg-primary/10 text-primary rounded-full">📊</div>
      <h3 className="text-foreground font-bold text-lg">Importar MS Project</h3>
      <p className="text-xs text-muted-foreground mb-6">Suba o PDF do cronograma para análise de IA</p>
      
      <Input 
        type="file" 
        id="pdf-upload" 
        className="hidden" 
        accept="application/pdf"
        onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
        disabled={isProcessing}
      />
      
      <Label 
        htmlFor="pdf-upload"
        className={`inline-flex items-center justify-center px-6 py-2 rounded-full font-bold text-sm cursor-pointer transition-all ${
          isProcessing ? 'bg-muted text-muted-foreground' : 'bg-primary text-primary-foreground hover:scale-105 hover:bg-primary/90'
        }`}
      >
        {isProcessing ? (
          <>
            <Loader2 className="mr-2 animate-spin" />
            IA ANALISANDO...
          </>
        ) : (
          <>
             <Upload className="mr-2" />
             SELECIONAR PDF
          </>
        )}
      </Label>
    </div>
  );
}
