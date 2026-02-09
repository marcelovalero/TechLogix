'use client';

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LayoutGrid, AlertCircle, CheckCircle2, ChevronRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectSummary {
    id: string;
    nome: string;
    atrasos: number;
    pendencias: number;
    concluidas: number;
    codigo: string;
}

interface ProjectSelectorProps {
  projects: ProjectSummary[];
  onSelect: (projectId: string) => void;
}

export function ProjectSelector({ projects, onSelect }: ProjectSelectorProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 p-2">
      {projects.map((projeto) => (
        <Card 
          key={projeto.id} 
          className="group relative border-border/50 bg-card hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer overflow-hidden rounded-xl"
          onClick={() => onSelect(projeto.id)}
        >
          {/* Indicador Lateral de Status */}
          <div className={`absolute left-0 top-0 bottom-0 w-1.5 rounded-l-xl ${
            projeto.atrasos > 0 ? 'bg-destructive' : 'bg-health-good'
          }`} />

          <CardHeader className="pb-3 pl-6">
            <div className="flex justify-between items-start">
              <div className="p-2 bg-secondary/50 rounded-lg group-hover:bg-primary/10 transition-colors">
                <LayoutGrid size={20} className="text-muted-foreground group-hover:text-primary" />
              </div>
              <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-tight">
                Cód: {projeto.codigo || '001'}
              </Badge>
            </div>
            <CardTitle className="text-lg font-bold text-foreground mt-2">
              {projeto.nome}
            </CardTitle>
          </CardHeader>

          <CardContent className="pl-6">
            <div className="space-y-3">
              {/* Resumo de Governança no Card */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <AlertCircle size={14} className={projeto.atrasos > 0 ? "text-destructive" : "text-muted-foreground/50"} />
                  <span>Atrasos:</span>
                </div>
                <span className={`font-bold ${projeto.atrasos > 0 ? "text-destructive" : "text-foreground"}`}>
                  {projeto.atrasos}
                </span>
              </div>

               <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Clock size={14} className="text-muted-foreground/50" />
                  <span>Pendentes:</span>
                </div>
                <span className="font-bold text-foreground">{projeto.pendencias}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <CheckCircle2 size={14} className="text-muted-foreground/50" />
                  <span>Concluídas:</span>
                </div>
                <span className="font-bold text-foreground">{projeto.concluidas}</span>
              </div>

              {/* Botão de Entrada Discreto */}
              <div className="pt-3 border-t border-border/50 flex justify-end items-center text-primary text-xs font-bold uppercase tracking-wider group-hover:gap-2 transition-all">
                Acessar Obra <ChevronRight size={16} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
