'use client';

import { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { CollaborationMetric, CulturalFit } from '@/lib/types';
import { GitPullRequest, Handshake, MessageCircle, Info, Star, Zap, UserCheck } from 'lucide-react';

interface CollaborationAndCultureProps {
  collaborationData: CollaborationMetric[];
  cultureData: CulturalFit[];
}

const metricIcons: Record<CollaborationMetric['name'], React.ElementType> = {
  'Mentoria Ativa': Handshake,
  'Contribuição Cross-Team': GitPullRequest,
  'Feedback Construtivo': MessageCircle,
};

const cultureIcons: Record<CulturalFit['name'], React.ElementType> = {
    'Proatividade': Zap,
    'Ownership': Star,
    'Foco no Cliente': UserCheck,
}

export function CollaborationAndCulture({ collaborationData, cultureData }: CollaborationAndCultureProps) {
  return (
    <TooltipProvider>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Colaboração & Cultura
          </CardTitle>
          <CardDescription>
            Análise de métricas que indicam o nível de colaboração radical e alinhamento com a cultura da empresa.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-8">
          
          {/* Collaboration Section */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              Colaboração Radical
              <Tooltip>
                <TooltipTrigger><Info className="h-4 w-4 text-muted-foreground" /></TooltipTrigger>
                <TooltipContent className="max-w-xs">
                  <p>Mede a disposição para ir além do escopo individual, compartilhando conhecimento e ajudando outras equipes a alcançarem seus objetivos.</p>
                </TooltipContent>
              </Tooltip>
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {collaborationData.map((metric) => {
                const Icon = metricIcons[metric.name];
                return (
                  <Card key={metric.name} className="bg-card/50">
                    <CardHeader className="pb-2">
                      <CardDescription className="flex items-center justify-between text-sm">
                        {metric.name}
                         <Tooltip>
                            <TooltipTrigger><Info className="h-3 w-3" /></TooltipTrigger>
                            <TooltipContent className="max-w-xs"><p>{metric.description}</p></TooltipContent>
                        </Tooltip>
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold flex items-center gap-2"><Icon className="h-6 w-6 text-primary"/> {metric.value}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
          
          {/* Culture Section */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
                Fit Cultural Ativo
                <Tooltip>
                    <TooltipTrigger><Info className="h-4 w-4 text-muted-foreground" /></TooltipTrigger>
                    <TooltipContent className="max-w-xs">
                    <p>Avalia o alinhamento do colaborador com os valores fundamentais da empresa, observado através de ações e comportamentos concretos.</p>
                    </TooltipContent>
                </Tooltip>
            </h3>
             <div className="space-y-3">
                {cultureData.map((fit) => {
                    const Icon = cultureIcons[fit.name];
                    return (
                        <div key={fit.name}>
                            <h4 className="font-medium flex items-center gap-2">
                                <Icon className="h-4 w-4 text-primary" /> {fit.name}
                                <Tooltip>
                                    <TooltipTrigger><Info className="h-3 w-3 text-muted-foreground" /></TooltipTrigger>
                                    <TooltipContent className="max-w-xs"><p>{fit.description}</p></TooltipContent>
                                </Tooltip>
                            </h4>
                            <p className="text-sm text-muted-foreground pl-6 border-l-2 border-border ml-2 mt-1 pt-1 pb-1">"{fit.evidence}"</p>
                        </div>
                    )
                })}
            </div>
          </div>

        </CardContent>
      </Card>
    </TooltipProvider>
  );
}
