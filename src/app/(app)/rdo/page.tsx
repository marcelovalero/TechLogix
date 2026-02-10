'use client';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MobileChecklist } from './_components/mobile-checklist';
import { useState } from 'react';
import type { ChecklistFVSItem } from '@/lib/types';

// Mock data
const mockChecklistItems: { description: string }[] = [
    { description: 'Verificar se a nomenclatura dos arquivos está de acordo com o padrão.' },
    { description: 'Conferir se todas as espessuras e escalas de linha estão representadas corretamente no PDF.' },
    { description: 'Verificar se foram representados os eixos estruturais e de amarração.' },
];

export default function RDOPage() {
    const [checklistItems, setChecklistItems] = useState<ChecklistFVSItem[]>(
        mockChecklistItems.map(item => ({...item, status: 'N/A'}))
    );

    const handleUpdate = (index: number, status: ChecklistFVSItem['status']) => {
        const newItems = [...checklistItems];
        newItems[index].status = status;
        setChecklistItems(newItems);
    };

    return (
        <>
            <PageHeader title="Diário de Obra (RDO)" navId="internal-procedures" />
            <Card>
                <CardHeader>
                    <CardTitle>Relatório Diário de Obra</CardTitle>
                    <CardDescription>
                        Preencha as informações do dia e realize o checklist de verificação de serviço.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="p-4 rounded-lg">
                        <h2 className="text-lg font-semibold mb-4">Formulário RDO (Em desenvolvimento)</h2>
                        <div className="h-40 flex items-center justify-center text-muted-foreground border-2 border-dashed rounded-lg">
                            <p>Aqui ficarão os campos de Clima, Efetivo, Atividades e Ocorrências.</p>
                        </div>
                    </div>

                    <div className="mt-6">
                        <MobileChecklist 
                            taskName="Verificação de Serviço - Estrutura"
                            items={checklistItems}
                            onUpdate={handleUpdate}
                        />
                    </div>
                </CardContent>
            </Card>
        </>
    );
}
