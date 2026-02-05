'use client';

import type { ScheduleAuditResult } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AlertCircle, FileWarning, GanttChartSquare } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { DesignerRankingCard } from './projector-ranking';

export function ScheduleAuditDashboard({ result }: { result: ScheduleAuditResult }) {
  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <GanttChartSquare />
          Relatório de Auditoria do Cronograma
        </CardTitle>
        <CardDescription>
          Análise de performance e inconsistências lógicas identificadas pelo Assistente de IA.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        
        {/* Impact Prediction */}
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Previsão de Impacto</AlertTitle>
          <AlertDescription>
            {result.impactPrediction}
          </AlertDescription>
        </Alert>

        {/* Logic Errors */}
        {result.logicErrors.length > 0 && (
          <div>
            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
                <FileWarning className="text-health-warning" />
                Inconsistências Lógicas
            </h3>
            <div className="rounded-md border border-border/50">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tarefa</TableHead>
                    <TableHead>Tipo de Erro</TableHead>
                    <TableHead>Descrição</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.logicErrors.map((error, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{error.taskName} (ID: {error.taskId})</TableCell>
                      <TableCell><Badge variant="destructive">{error.errorType}</Badge></TableCell>
                      <TableCell className="text-muted-foreground">{error.description}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}

        {/* Designer Ranking */}
        {result.designerRanking.length > 0 && (
            <DesignerRankingCard rankingData={result.designerRanking} />
        )}
      </CardContent>
    </Card>
  );
}
