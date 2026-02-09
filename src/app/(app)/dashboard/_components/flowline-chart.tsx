'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';

export function FlowlineChart({ tasks }: {tasks: any[]}) {
  // A Linha de Balanço mostra: Eixo Y (Setores/Pavimentos) vs Eixo X (Tempo)
  return (
    <Card>
        <CardHeader>
             <CardTitle>Linha de Balanço: Continuidade de Equipas</CardTitle>
             <CardDescription className="flex justify-end gap-4 text-xs">
                <span className="flex items-center gap-1 text-chart-2 font-bold">● Alvenaria</span>
                <span className="flex items-center gap-1 text-chart-1 font-bold">● Elétrica</span>
                <span className="flex items-center gap-1 text-chart-3 font-bold">● Reboco</span>
             </CardDescription>
        </CardHeader>
      <CardContent>
          <div className="h-64 border-l border-b border-border relative">
            {/* Renderização das linhas de ritmo de cada equipa */}
            <p className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 text-xs text-muted-foreground uppercase">Tempo (Semanas)</p>
            <p className="absolute left-[-55px] top-1/2 -translate-y-1/2 -rotate-90 text-xs text-muted-foreground uppercase whitespace-nowrap">Setores / Pavimentos</p>
            
            {/* Placeholder para o Gráfico SVG de Fluxo */}
            <div className="flex items-center justify-center h-full italic text-muted-foreground/50 text-sm">
              [Visualização de Inclinação de Produtividade: Detectando Gargalos de Fluxo]
            </div>
          </div>
      </CardContent>
      <CardFooter className="mt-4 p-4 bg-health-warning/10 border-t border-health-warning/20 rounded-b-lg">
        <p className="text-xs text-health-warning-foreground italic font-semibold">
          ⚠️ ALERTA DE FLUXO: A equipa de Elétrica está a aproximar-se da Alvenaria no 3º Pavimento. Risco de paragem por falta de frente de trabalho em 4 dias.
        </p>
      </CardFooter>
    </Card>
  );
}
