'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { Button } from './button';
import { X } from 'lucide-react';

export function ImageUploader({ onImagesChange, initialImages = [] }: { onImagesChange: (images: string[]) => void, initialImages: string[] }) {
  const { toast } = useToast();
  const [previews, setPreviews] = useState<string[]>(initialImages);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPreviews(initialImages);
  }, [initialImages]);

  const addImage = useCallback((base64: string) => {
    setPreviews(prev => {
      const newPreviews = [...prev, base64];
      onImagesChange(newPreviews);
      return newPreviews;
    });
  }, [onImagesChange]);

  const removeImage = (index: number) => {
    const newPreviews = previews.filter((_, i) => i !== index);
    setPreviews(newPreviews);
    onImagesChange(newPreviews);
  };
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        if (!file.type.startsWith('image/')) {
          toast({ variant: 'destructive', title: 'Arquivo inválido', description: `${file.name} não é uma imagem.` });
          return;
        }
        convertToBase64(file);
      });
    }
  };

  const convertToBase64 = (file: File) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const base64 = reader.result as string;
      addImage(base64);
    };
    reader.onerror = () => {
      toast({ variant: 'destructive', title: 'Erro de Leitura', description: 'Não foi possível ler o arquivo selecionado.' });
    };
  };

  const handlePaste = useCallback((event: ClipboardEvent) => {
    const items = event.clipboardData?.items;
    if (!items) return;

    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf("image") !== -1) {
        const blob = items[i].getAsFile();
        if (blob) {
          convertToBase64(blob as File);
        }
      }
    }
  }, [addImage]);

  useEffect(() => {
    window.addEventListener('paste', handlePaste);
    return () => {
      window.removeEventListener('paste', handlePaste);
    };
  }, [handlePaste]);


  return (
    <div className="border-2 border-dashed border-border rounded-lg p-4 bg-secondary/30 hover:border-primary/50 transition-colors">
      <div className="text-center text-xs text-muted-foreground">
        <p>Clique para anexar ou <strong>pressione Ctrl+V</strong> para colar um print</p>
        <input 
          ref={fileInputRef}
          type="file" 
          accept="image/*" 
          multiple
          className="hidden" 
          id="fileInput"
          onChange={handleFileChange}
        />
        <label htmlFor="fileInput" className="mt-2 inline-block cursor-pointer bg-muted px-3 py-1 rounded text-primary hover:bg-muted/80">
          Selecionar Imagem
        </label>
      </div>

      {previews.length > 0 && (
        <div className="grid grid-cols-4 gap-2 mt-4">
          {previews.map((img, idx) => (
            <div key={idx} className="relative group aspect-video">
              <Image src={img} layout="fill" objectFit="cover" className="rounded border border-border" alt={`Preview ${idx + 1}`} />
              <Button
                variant="destructive"
                size="icon"
                className="absolute top-1 right-1 h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => removeImage(idx)}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
