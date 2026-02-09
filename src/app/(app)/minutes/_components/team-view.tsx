'use client';

import * as React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Briefcase, MessageSquare, Check } from "lucide-react";
import type { TeamMember } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { toast as sonnerToast } from 'sonner';

export type TeamMetric = {
  member: TeamMember;
  totalPendentes: number;
  totalAtrasadas: number;
}

interface TeamViewProps {
  teamData: TeamMetric[];
}

const gerarTextoCobranca = (memberName: string, totalAtrasadas: number, totalPendentes: number) => {
    if (totalAtrasadas > 0) {
        return `Prezado(a) ${memberName},\n\nVerificamos em nosso sistema de governança que há ${totalAtrasadas} tarefa(s) sob sua responsabilidade com prazo expirado. Para garantir o andamento do projeto, por favor, atualize o status o mais breve possível.\n\nAtenciosamente,\nEquipe de Gestão.`;
    }
    return `Prezado(a) ${memberName},\n\nLembrete amigável sobre as ${totalPendentes} pendências em seu nome no logbook do projeto. Agradecemos a sua colaboração para mantê-lo atualizado.\n\nAtenciosamente,\nEquipe de Gestão.`;
};


function MemberCard({ metric }: { metric: TeamMetric }) {
  const { toast } = useToast();
  const [copied, setCopied] = React.useState(false);

  const handleCobrar = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click
    
    if (metric.totalPendentes === 0) {
        sonnerToast.info("Nenhuma pendência para este membro.");
        return;
    }

    const texto = gerarTextoCobranca(metric.member.name, metric.totalAtrasadas, metric.totalPendentes);
    navigator.clipboard.writeText(texto);
    setCopied(true);
    sonnerToast.success("Texto de cobrança copiado!");
    setTimeout(() => setCopied(false), 2500);
  };
  
  return (
    <Card className="hover:shadow-sm transition-shadow">
      <CardContent className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 border">
            <AvatarImage src={metric.member.avatarUrl} alt={metric.member.name} data-ai-hint={metric.member.avatarHint} />
            <AvatarFallback>{metric.member.name.substring(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-bold">{metric.member.name}</p>
            <p className="text-xs text-muted-foreground">{metric.member.function || 'Responsável'}</p>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          <div className="text-center">
            <p className="text-[10px] text-muted-foreground uppercase font-bold">Pendentes</p>
            <p className="text-sm font-bold">{metric.totalPendentes}</p>
          </div>
          
          {metric.totalAtrasadas > 0 && (
            <div className="text-center bg-destructive/10 px-2 py-1 rounded border border-destructive/20">
              <p className="text-[10px] text-destructive uppercase font-bold">Atrasos</p>
              <p className="text-sm font-bold text-destructive">{metric.totalAtrasadas}</p>
            </div>
          )}

          <Button size="icon" variant="ghost" className="text-primary hover:bg-primary/5" onClick={handleCobrar} title="Copiar mensagem de cobrança">
            {copied ? <Check size={18} /> : <MessageSquare size={18} />}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}


export function TeamView({ teamData }: TeamViewProps) {
  const internos = teamData.filter(m => m.member.company === 'Berton Engenharia');
  const externos = teamData.filter(m => m.member.company !== 'Berton Engenharia');
  
  return (
    <div className="grid md:grid-cols-2 gap-6">
      
      {/* Coluna: Equipe Interna */}
      <div className="space-y-4">
        <h3 className="font-bold flex items-center gap-2 text-foreground">
          <User size={18} /> Equipe Interna
        </h3>
        {internos.length > 0 ? internos.map(metric => (
          <MemberCard key={metric.member.id} metric={metric} />
        )) : <p className="text-sm text-muted-foreground p-4 text-center">Nenhum membro interno com tarefas neste projeto.</p>}
      </div>

      {/* Coluna: Fornecedores e Clientes (Externos) */}
      <div className="space-y-4">
        <h3 className="font-bold flex items-center gap-2 text-foreground">
          <Briefcase size={18} /> Parceiros Externos
        </h3>
         {externos.length > 0 ? externos.map(metric => (
          <MemberCard key={metric.member.id} metric={metric} />
        )) : <p className="text-sm text-muted-foreground p-4 text-center">Nenhum parceiro externo com tarefas neste projeto.</p>}
      </div>
    </div>
  );
}
