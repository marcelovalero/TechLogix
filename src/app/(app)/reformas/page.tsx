'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { renovationStages } from '@/lib/data';
import { RenovationStageCard } from './_components/renovation-stage-card';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function ReformasPage() {
  const [openStage, setOpenStage] = React.useState('stage-1');

  const calculateStageProgress = (stage: (typeof renovationStages)[0]) => {
    const totalItems = stage.materials.length + stage.processes.length;
    if (totalItems === 0) return 0;
    const completedItems = stage.materials.filter(i => i.done).length + stage.processes.filter(i => i.done).length;
    return (completedItems / totalItems) * 100;
  };

  return (
    <>
      <PageHeader title="Gestão de Reformas" navId="reformas" />
      
      <div className="w-full">
        <Accordion 
          type="single" 
          value={openStage}
          onValueChange={setOpenStage}
          collapsible 
          className="w-full space-y-4"
        >
          {renovationStages.map(stage => {
            const progress = calculateStageProgress(stage);
            return (
              <Card as={AccordionItem} value={stage.id} key={stage.id} className="border-border/50">
                <CardHeader className="p-0">
                  <AccordionTrigger className="hover:no-underline p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full sm:pr-4">
                      <div className='text-left'>
                        <h3 className="font-bold text-lg text-foreground/90">{stage.title}</h3>
                        <p className="text-sm text-muted-foreground font-normal">{stage.description}</p>
                      </div>
                      <div className="flex items-center gap-4 mt-2 sm:mt-0 w-full sm:w-64">
                         <Progress value={progress} className="h-2 w-full" />
                         <span className="text-sm font-semibold text-primary w-12 text-right">{Math.round(progress)}%</span>
                      </div>
                    </div>
                  </AccordionTrigger>
                </CardHeader>
                <AccordionContent className="p-4 pt-0">
                  <RenovationStageCard stage={stage} />
                </AccordionContent>
              </Card>
            )
          })}
        </Accordion>
      </div>
    </>
  );
}
