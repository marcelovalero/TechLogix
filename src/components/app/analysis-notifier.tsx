'use client';

import { useEffect } from 'react';
import { toast } from "sonner";
import { useRouter } from 'next/navigation';
import type { Ata } from '@/lib/types';
import { storageService } from '@/services/storageService';

export function AnalysisNotifier() {
  const router = useRouter();

  useEffect(() => {
    const handleStorageChange = () => {
      const statusRaw = storageService.get<any>('analysis_status');
      if (!statusRaw) return;

      try {
        const data = statusRaw;

        if (data?.status === 'completed') {
          toast.success("Análise de Reunião Concluída!", {
            description: `A ata da reunião "${data.meetingTitle}" está pronta para sua revisão.`,
            action: {
              label: "Revisar Agora",
              onClick: () => {
                storageService.save('routeToCuration', data.meetingId);
                router.push(`/minutes`);
                // Do not remove status here. The target page will clear it.
              },
            },
            duration: 10000,
          });
          // Do not remove status, so the bell icon can remain active.
        }
        
        if (data?.status === 'error') {
          toast.error("Erro no Processamento", {
            description: data.message || "Houve um problema ao analisar o vídeo. Tente novamente.",
          });
          storageService.save('analysis_status', null); // Clean up on error
        }
      } catch (e) {
        console.error("Failed to parse analysis status from localStorage", e);
        storageService.save('analysis_status', null);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    // Also run on mount in case the event was missed
    handleStorageChange(); 

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [router]);

  return null; // Component is invisible
}
