'use client';

import { useEffect } from 'react';
import { toast } from "sonner";
import { useRouter } from 'next/navigation';
import type { Ata } from '@/lib/types';

export function AnalysisNotifier() {
  const router = useRouter();

  useEffect(() => {
    const handleStorageChange = () => {
      const statusRaw = localStorage.getItem('analysis_status');
      if (!statusRaw) return;

      try {
        const data = JSON.parse(statusRaw);

        if (data?.status === 'completed') {
          toast.success("Análise de Reunião Concluída!", {
            description: `A ata da reunião "${data.meetingTitle}" está pronta para sua revisão.`,
            action: {
              label: "Revisar Agora",
              onClick: () => {
                localStorage.setItem('routeToCuration', data.meetingId);
                router.push(`/minutes`);
              },
            },
            duration: 10000,
          });
          localStorage.removeItem('analysis_status'); // Clean up
        }
        
        if (data?.status === 'error') {
          toast.error("Erro no Processamento", {
            description: "Houve um problema ao analisar o vídeo. Tente novamente.",
          });
          localStorage.removeItem('analysis_status'); // Clean up
        }
      } catch (e) {
        console.error("Failed to parse analysis status from localStorage", e);
        localStorage.removeItem('analysis_status');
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
