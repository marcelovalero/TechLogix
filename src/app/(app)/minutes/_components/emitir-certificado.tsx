'use client';

import * as React from 'react';
import { complianceService } from '@/services/complianceService';
import { certificateService } from '@/services/certificateService';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Award, Loader2, ShieldAlert, ShieldCheck } from 'lucide-react';
import type { EntityId } from '@/lib/types';

interface EmitirCertificadoProps {
    projectId: EntityId;
    userId: EntityId;
}

export function EmitirCertificado({ projectId, userId }: EmitirCertificadoProps) {
  const { toast } = useToast();
  const [readiness, setReadiness] = React.useState<{ canIssue: boolean; pendingCount: number; criticalIssues: string[]; } | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    setIsLoading(true);
    const status = complianceService.checkProjectReadiness(projectId);
    setReadiness(status);
    setIsLoading(false);
  }, [projectId]);

  const handleIssue = () => {
    if (readiness?.canIssue) {
      const newCertificate = certificateService.issueCertificate(userId, projectId);
      toast({
        title: "Certificado Emitido com Sucesso!",
        description: `Hash de Validação: ${newCertificate.id}`,
      });
      // Re-check readiness to update UI if needed, though it should still be ready.
      const status = complianceService.checkProjectReadiness(projectId);
      setReadiness(status);
    }
  };

  if (isLoading) {
    return (
        <Card>
            <CardContent className="p-6 flex items-center justify-center h-48">
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    <p className="text-sm">Analisando conformidade...</p>
                </div>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card className={readiness?.canIssue ? "border-green-500/30" : "border-amber-500/30"}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Award /> Certificação de Conclusão
        </CardTitle>
        <CardDescription>
            Gera o certificado oficial de conclusão da obra após validar as pendências.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {readiness?.canIssue ? (
          <div className="space-y-4 text-center p-4 bg-green-500/10 rounded-lg">
            <ShieldCheck className="h-12 w-12 text-green-500 mx-auto" />
            <p className="font-semibold text-green-400">Projeto Apto para Certificação</p>
            <p className="text-sm text-muted-foreground">Todas as tarefas e decisões de atas foram concluídas.</p>
            <Button onClick={handleIssue}>Gerar Certificado Assinado</Button>
          </div>
        ) : (
          <div className="space-y-4">
            <Alert variant="destructive" className="bg-amber-500/10 border-amber-500/20 text-amber-500 [&>svg]:text-amber-500">
                <ShieldAlert className="h-4 w-4" />
                <AlertTitle>Emissão Bloqueada</AlertTitle>
                <AlertDescription>
                   Existem {readiness?.pendingCount} tarefa(s) pendente(s) no Logbook.
                </AlertDescription>
            </Alert>
            {readiness?.criticalIssues && readiness.criticalIssues.length > 0 && (
              <div className="bg-red-500/10 p-3 rounded border border-red-500/20 max-h-40 overflow-y-auto">
                <p className="text-[10px] font-bold text-red-500 uppercase mb-2">Pendências Críticas:</p>
                <ul className="text-xs list-disc pl-4 text-muted-foreground">
                  {readiness.criticalIssues.slice(0, 5).map((issue, i) => <li key={i}>{issue}</li>)}
                   {readiness.criticalIssues.length > 5 && <li>E mais {readiness.criticalIssues.length - 5}...</li>}
                </ul>
              </div>
            )}
            <Button disabled variant="secondary" className="w-full">Conclua as pendências para emitir</Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
