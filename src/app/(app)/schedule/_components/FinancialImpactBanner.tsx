'use client';

import * as React from 'react';
import { financialImpactService } from '@/services/financialImpactService';

interface FinancialImpactBannerProps {
  daysDelayed: number;
  project: any;
}

export function FinancialImpactBanner({ daysDelayed, project }: FinancialImpactBannerProps) {
  if (!project?.budget) return null;

  const impact = financialImpactService.calculateDelayCost(project, daysDelayed);

  if (daysDelayed <= 0) return (
    <div className="p-3 bg-green-500/10 border border-green-500/50 rounded-lg text-green-400 text-xs font-bold text-center">
      🚀 CRONOGRAMA OTIMIZADO: Economia estimada de R$ {Math.abs(impact.totalImpact).toLocaleString('pt-BR')}
    </div>
  );

  return (
    <div className="p-4 bg-red-900/30 border border-red-500/50 rounded-xl">
      <div className="flex justify-between items-center mb-2">
        <h4 className="text-[10px] font-bold text-red-400 uppercase">Impacto Financeiro do Atraso</h4>
        <span className="text-lg font-black text-red-500">
          R$ {impact.totalImpact.toLocaleString('pt-BR')}
        </span>
      </div>
      
      <div className="grid grid-cols-2 gap-2 text-[9px] text-muted-foreground uppercase tracking-tighter">
        <div className="bg-slate-900 p-2 rounded">
          Custo de Canteiro: <span className="text-foreground">R$ {impact.breakdown.fixed.toLocaleString('pt-BR')}</span>
        </div>
        <div className="bg-slate-900 p-2 rounded">
          Custo de Oportunidade: <span className="text-foreground">R$ {impact.breakdown.opportunity.toLocaleString('pt-BR')}</span>
        </div>
      </div>
      
      <p className="mt-3 text-[10px] text-red-400 italic leading-tight">
        ⚠️ "Este atraso de {daysDelayed} dias consome {(impact.totalImpact / project.budget.profit * 100).toFixed(1)}% da margem de lucro prevista."
      </p>
    </div>
  );
}
