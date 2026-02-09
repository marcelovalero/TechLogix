'use client';

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HardHat, ArrowRight } from "lucide-react";
import type { Task } from '@/lib/types';

interface ProjectSummary {
    id: string;
    nome: string;
    atrasos: number;
    pendencias: number;
}

interface ProjectSelectorProps {
  projects: ProjectSummary[];
  onSelect: (projectId: string) => void;
}

export function ProjectSelector({ projects, onSelect }: ProjectSelectorProps) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 p-1">
      {projects.map((projeto) => (
        <Card 
          key={projeto.id} 
          className="hover:border-primary cursor-pointer transition-all hover:shadow-lg group"
          onClick={() => onSelect(projeto.id)}
        >
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-bold">{projeto.nome}</CardTitle>
            <HardHat size={18} className="text-slate-400 group-hover:text-primary" />
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Badge variant="destructive" className={projeto.atrasos > 0 ? '' : 'bg-transparent text-muted-foreground border-border/50'}>
                {projeto.atrasos} Atraso(s)
              </Badge>
              <Badge variant="outline">
                {projeto.pendencias} Pendente(s)
              </Badge>
            </div>
            <div className="mt-4 flex items-center text-xs text-primary font-bold">
              ACESSAR GOVERNANÇA <ArrowRight size={14} className="ml-1" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
