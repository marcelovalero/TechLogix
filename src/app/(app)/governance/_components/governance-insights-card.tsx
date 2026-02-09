'use client';

import type { GovernanceAnalysisResult } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AlertCircle, Bot, MailWarning, MessageSquareWarning, UserPlus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export function GovernanceInsightsCard({ result }: { result: GovernanceAnalysisResult }) {
  const { toast } = useToast();

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(result.suggestedMessage);
    toast({ title: "Mensagem Copiada!", description: "A sugestão de mensagem foi copiada para a área de transferência." });
  }

  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <Bot />
          Análise de Governança da IA
        </CardTitle>
        <CardDescription>
          Pontos de atenção e sugestões identificados pelo assistente com base no logbook atual.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        
        {result.criticalActions.length > 0 && (
          <div>
            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
                <AlertCircle className="text-health-danger" />
                Ações Críticas Atrasadas
            </h3>
            <div className="rounded-md border border-border/50">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tarefa</TableHead>
                    <TableHead>Responsável</TableHead>
                    <TableHead className="text-right">Dias de Atraso</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.criticalActions.map((action) => (
                    <TableRow key={action.taskId}>
                      <TableCell className="font-medium">{action.subject}</TableCell>
                      <TableCell><Badge variant="secondary">{action.responsible}</Badge></TableCell>
                      <TableCell className="text-right font-bold text-destructive">{action.daysOverdue}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}

        {result.deadlineRisks.length > 0 && (
           <div>
            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
                <MailWarning className="text-health-warning" />
                Riscos de Prazo (Próximos 7 Dias)
            </h3>
            <div className="rounded-md border border-border/50">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tarefa</TableHead>
                    <TableHead>Responsável</TableHead>
                    <TableHead className="text-right">Vencimento</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.deadlineRisks.map((risk) => (
                    <TableRow key={risk.taskId}>
                      <TableCell className="font-medium">{risk.subject}</TableCell>
                      <TableCell><Badge variant="secondary">{risk.responsible}</Badge></TableCell>
                      <TableCell className="text-right">{risk.dueDate}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}

        {result.unassignedTasks && result.unassignedTasks.length > 0 && (
            <Alert className="border-health-warning/50 text-health-warning-foreground [&>svg]:text-health-warning">
                <UserPlus className="h-4 w-4" />
                <AlertTitle>Tarefas Sem Responsável</AlertTitle>
                <AlertDescription>
                    <p>Existem {result.unassignedTasks.length} tarefas sem um responsável claro. Para garantir a rastreabilidade, atribua um responsável a cada uma:</p>
                    <ul className="list-disc pl-5 mt-2 text-xs">
                        {result.unassignedTasks.map(task => (
                            <li key={task.taskId}><strong>{task.subject}</strong> (ID: {task.taskId})</li>
                        ))}
                    </ul>
                </AlertDescription>
            </Alert>
        )}
        
        <Alert>
          <MessageSquareWarning className="h-4 w-4" />
          <AlertTitle>Sugestão de Mensagem Diplomática</AlertTitle>
          <AlertDescription className="flex flex-col gap-4">
            <p className="italic">"{result.suggestedMessage}"</p>
            <Button size="sm" onClick={handleCopyMessage} className="self-start">
              Copiar Mensagem
            </Button>
          </AlertDescription>
        </Alert>

      </CardContent>
    </Card>
  );
}
