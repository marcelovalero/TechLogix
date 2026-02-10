
'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function WorkChecklistManager({ projectId }: { projectId: string }) {
  // Mock data for display
  const checklists = [
    {
      id: 'FVS001',
      name: 'FVS_ALVENARIA_P1.pdf',
      inspector: 'Eng. Marcos',
      date: '09/02/2026',
      status: 'APROVADO'
    },
    {
      id: 'FVS002',
      name: 'FVS_IMPER_S1.pdf',
      inspector: 'Eng. Thais',
      date: '11/02/2026',
      status: 'COM_RESSALVAS'
    }
  ];

  return (
    <div className="space-y-6">
        <div className="bg-health-warning/5 border border-health-warning/20 p-4 rounded-xl">
            <h3 className="text-xs font-bold text-health-warning uppercase flex items-center gap-2">
                <span>🏗️</span> Módulo de Checklists de Obra (FVS)
            </h3>
            <p className="text-[10px] text-muted-foreground">Upload de fichas de verificação física e conformidade de execução.</p>
        </div>

        <div className="border-2 border-dashed border-border rounded-2xl p-8 bg-card text-center hover:border-primary/50 transition-all cursor-pointer">
            <input type="file" className="hidden" id="fvs-upload" accept="application/pdf" />
            <label htmlFor="fvs-upload" className="cursor-pointer">
            <div className="text-2xl mb-2">📄</div>
            <span className="text-xs font-bold text-foreground">Subir PDF de Checklist de Campo (FVS)</span>
            <p className="text-[9px] text-muted-foreground mt-1">A IA processará automaticamente os itens de conformidade.</p>
            </label>
        </div>

        <div className="space-y-3">
            <h4 className="text-sm font-semibold text-muted-foreground">Checklists Recentes</h4>
            {checklists.map(checklist => (
                <div key={checklist.id} className="bg-card border border-border/50 p-3 rounded-lg flex justify-between items-center">
                    <div>
                        <p className="text-xs font-bold text-foreground">{checklist.name}</p>
                        <p className="text-[9px] text-muted-foreground uppercase">Inspeção: {checklist.date} | Resp: {checklist.inspector}</p>
                    </div>
                    <span className={`px-2 py-1 text-[9px] font-black rounded ${
                        checklist.status === 'APROVADO' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'
                    }`}>
                        {checklist.status.replace('_', ' ')}
                    </span>
                </div>
            ))}
        </div>
    </div>
  );
}
