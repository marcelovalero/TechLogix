'use client';

import * as React from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import type { RenovationStage } from '@/lib/types';
import { cn } from '@/lib/utils';
import { MessageSquare, Wrench, Package } from 'lucide-react';

interface RenovationStageCardProps {
  stage: RenovationStage;
}

export function RenovationStageCard({ stage }: RenovationStageCardProps) {
  const [materials, setMaterials] = React.useState(stage.materials);
  const [processes, setProcesses] = React.useState(stage.processes);

  const handleToggle = (
    id: string,
    type: 'material' | 'process'
  ) => {
    if (type === 'material') {
      setMaterials(
        materials.map((item) =>
          item.id === id ? { ...item, done: !item.done } : item
        )
      );
    } else {
      setProcesses(
        processes.map((item) =>
          item.id === id ? { ...item, done: !item.done } : item
        )
      );
    }
  };

  const completedMaterials = materials.filter(i => i.done).length;
  const completedProcesses = processes.filter(i => i.done).length;

  return (
    <div className="space-y-6 pt-4 border-t border-border/50">
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5 text-primary"/> Insumos
            </CardTitle>
            <CardDescription>
              {completedMaterials} de {materials.length} itens recebidos/comprados.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {materials.map(item => (
              <div key={item.id} className="flex items-center space-x-3">
                <Checkbox 
                  id={`${stage.id}-${item.id}`} 
                  checked={item.done}
                  onCheckedChange={() => handleToggle(item.id, 'material')}
                />
                <Label 
                  htmlFor={`${stage.id}-${item.id}`}
                  className={cn("text-sm transition-colors cursor-pointer", item.done && "text-muted-foreground line-through")}
                >
                  {item.name}
                </Label>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wrench className="w-5 h-5 text-primary"/> Processos
            </CardTitle>
             <CardDescription>
              {completedProcesses} de {processes.length} tarefas concluídas.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {processes.map(item => (
              <div key={item.id} className="flex items-center space-x-3">
                <Checkbox 
                  id={`${stage.id}-${item.id}`} 
                  checked={item.done}
                  onCheckedChange={() => handleToggle(item.id, 'process')}
                />
                <Label 
                  htmlFor={`${stage.id}-${item.id}`}
                  className={cn("text-sm transition-colors cursor-pointer", item.done && "text-muted-foreground line-through")}
                >
                  {item.name}
                </Label>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      {stage.clientUpdate && (
        <Card className="bg-card/50 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <MessageSquare className="w-5 h-5"/> Ponto com o Cliente
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row gap-6 items-start">
             <Image 
                src={stage.clientUpdate.photoUrl}
                alt={stage.clientUpdate.notes}
                width={300}
                height={200}
                className="rounded-lg object-cover w-full md:w-[300px] border border-border/50"
                data-ai-hint={stage.clientUpdate.photoHint}
             />
             <p className="text-muted-foreground italic mt-2 md:mt-0 flex-1">
                "{stage.clientUpdate.notes}"
             </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
