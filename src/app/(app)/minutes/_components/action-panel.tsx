'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Copy, Check, Bell } from "lucide-react";
import { toast } from "sonner";
import type { Task } from '@/lib/types';
import { teamMembers } from '@/lib/data';

export function ActionPanel({ task }: { task: Task }) {
  const [copied, setCopied] = useState(false);

  // Check if any responsible is external
  const isExternal = task.responsibles.some(respName => {
    const member = teamMembers.find(m => m.name === respName);
    // If member is not found, assume external for safety
    if (!member) return true; 
    return member?.company !== 'Berton Engenharia';
  });

  const gerarTextoCobranca = (t: Task) => {
    return `Prezado(a) ${t.responsibles.join(', ') || 'Parceiro'},\n\nEspero que esteja bem.\n\nIdentificamos em nosso sistema de governança que a pendência "${t.subject}", referente à obra ${t.project}, consta como não finalizada (prazo: ${new Date(t.date).toLocaleDateString('pt-BR')}).\n\nPoderia nos fornecer uma atualização sobre o status ou previsão de entrega? Este item é fundamental para o avanço das próximas etapas no Autodoc.\n\nAtenciosamente,\nEquipe de Gestão.`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(gerarTextoCobranca(task));
    setCopied(true);
    toast.success("Texto copiado para a área de transferência!");
    setTimeout(() => setCopied(false), 2500);
  };
  
  const handleNotify = () => {
    toast.info("Notificação enviada (simulação)", {
      description: `Uma notificação foi enviada para ${task.responsibles.join(', ')}.`
    });
  }

  if (isExternal) {
    return (
      <Button onClick={handleCopy} size="sm" variant="outline" className="gap-2">
        {copied ? <Check size={14}/> : <Copy size={14}/>} 
        {copied ? "Copiado!" : "Copiar Cobrança"}
      </Button>
    );
  }

  return (
    <Button variant="outline" size="sm" onClick={handleNotify} className="gap-2">
      <Bell size={14} /> Notificar Equipe
    </Button>
  );
}
