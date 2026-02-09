// src/services/analyticsService.ts
import type { Task } from '@/lib/types';
import { format, eachMonthOfInterval, startOfYear, endOfYear } from 'date-fns';
import { ptBR } from 'date-fns/locale';


// Mock helpers
function getMonthLabels(): string[] {
    return ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"];
}

function calculateTotalPlannedFor(month: string, tasks: Task[]): number {
    // This is a mock. A real implementation would be more complex.
    const monthIndex = getMonthLabels().indexOf(month);
    return (monthIndex + 1) * 15;
}

function calculateTotalActualFor(month: string, tasks: Task[]): number {
    // This is a mock. A real implementation would be more complex.
    const monthIndex = getMonthLabels().indexOf(month);
    const progressFactor = Math.random() * 0.2 + 0.8; // simulate some variance
    return (monthIndex + 1) * 15 * progressFactor;
}

function calculateVariance(planned: number[], actual: number[]): number {
    return (actual[actual.length - 1] || 0) - (planned[planned.length - 1] || 0);
}


export const analyticsService = {
  /**
   * Calcula os pontos das curvas BCWS (Planejado) e BCWP (Realizado)
   */
  getSCurveData: (tasks: any[]) => {
    if (!tasks || tasks.length === 0) {
        return [
            { week: 'S-4', planned: 10, actual: 8 },
            { week: 'S-3', planned: 25, actual: 22 },
            { week: 'S-2', planned: 50, actual: 45 },
            { week: 'S-1', planned: 75, actual: 68 },
            { week: 'Atual', planned: 90, actual: 85 },
        ];
    }
    
    // Agregamos o valor/peso de cada tarefa ao longo dos meses
    const periods = getMonthLabels(); // ex: ["Jan", "Fev", "Mar"]
    
    const plannedData = periods.map(p => calculateTotalPlannedFor(p, tasks));
    const actualData = periods.map(p => calculateTotalActualFor(p, tasks));

    const rechartsData = periods.map((period, index) => ({
      week: period,
      planned: Math.min(100, Math.round(plannedData[index])),
      actual: Math.min(100, Math.round(actualData[index])),
    }));

    return rechartsData;
  }
};
