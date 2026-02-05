'use client';
import { SvgLogo } from '@/components/app/logo';
import type { Ata } from '@/lib/types';
import React from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface AtaPdfTemplateProps {
  ata: Ata;
}

export const AtaPdfTemplate = React.forwardRef<HTMLDivElement, AtaPdfTemplateProps>(
  ({ ata }, ref) => {
    return (
      <div
        ref={ref}
        id="ata-to-print"
        className="w-[794px] p-12 bg-card text-card-foreground flex flex-col font-body border-t-8 border-primary"
      >
        {/* Header */}
        <header className="flex justify-between items-center pb-8 border-b border-border">
          <div className="w-48">
            <SvgLogo />
          </div>
          <div className="text-right">
            <h1 className="text-3xl font-bold font-headline text-primary">Ata de Reunião</h1>
            <p className="text-sm text-muted-foreground">Documento gerado pelo Sistema Berton</p>
          </div>
        </header>

        {/* Main Content */}
        <main className="py-8">
            <h2 className="text-2xl font-bold font-headline mb-4">{ata.subject}</h2>

            <div className="grid grid-cols-3 gap-x-8 gap-y-4 text-sm mb-8">
                <div>
                    <h3 className="font-bold text-muted-foreground">Projeto</h3>
                    <p>{ata.project}</p>
                </div>
                 <div>
                    <h3 className="font-bold text-muted-foreground">Data</h3>
                    <p>{format(new Date(ata.date), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}</p>
                </div>
                 <div>
                    <h3 className="font-bold text-muted-foreground">ID do Documento</h3>
                    <p className="font-mono text-xs">{ata.id}</p>
                </div>
                 <div className="col-span-2">
                    <h3 className="font-bold text-muted-foreground">Disciplinas Envolvidas</h3>
                    <p>{ata.discipline.join(', ')}</p>
                </div>
                 <div>
                    <h3 className="font-bold text-muted-foreground">Responsáveis</h3>
                    <p>{ata.responsibles.join(', ')}</p>
                </div>
            </div>

            <div className="prose prose-sm prose-invert max-w-none text-muted-foreground whitespace-pre-wrap border-t border-border pt-8">
                {ata.summary}
            </div>

            {ata.suggestedTasks && ata.suggestedTasks.length > 0 && (
                <div className="mt-12">
                    <h3 className="text-xl font-bold font-headline text-primary border-b border-primary/20 pb-2 mb-4">Tarefas Aprovadas</h3>
                    <ul className="space-y-4">
                        {ata.suggestedTasks.map((task, index) => (
                            <li key={index} className="p-4 border rounded-md bg-secondary/30">
                                <h4 className="font-bold">{task.title}</h4>
                                <p className="text-sm text-muted-foreground mt-1">{task.description}</p>
                                <div className="text-xs flex gap-4 mt-2">
                                    <span><strong>Responsável:</strong> {task.assignee}</span>
                                    <span><strong>Prioridade:</strong> {task.priority}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </main>
      </div>
    );
  }
);

AtaPdfTemplate.displayName = 'AtaPdfTemplate';
