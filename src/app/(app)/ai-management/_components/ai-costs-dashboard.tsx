'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { aiUsageService } from '@/services/aiUsageService';
import type { AIUsageLog } from '@/lib/types';
import { DollarSign, Save, Loader2 } from 'lucide-react';
import { format } from 'date-fns';

export function AICostsDashboard() {
  const { toast } = useToast();
  const [logs, setLogs] = useState<AIUsageLog[]>([]);
  const [dailySpend, setDailySpend] = useState(0);
  const [limit, setLimit] = useState(0);
  const [newLimit, setNewLimit] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const currentLogs = await aiUsageService.getLogs();
      const spend = await aiUsageService.getDailySpend();
      const currentLimit = await aiUsageService.getLimit();
      setLogs(currentLogs.sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
      setDailySpend(spend);
      setLimit(currentLimit);
    };
    fetchData();
  }, []);

  const handleSetLimit = async () => {
    const limitValue = parseFloat(newLimit);
    if (isNaN(limitValue) || limitValue < 0) {
      toast({ variant: 'destructive', title: 'Valor inválido', description: 'Insira um número positivo para o limite.' });
      return;
    }
    setIsLoading(true);
    await aiUsageService.setLimit(limitValue);
    setLimit(limitValue);
    setIsLoading(false);
    setNewLimit('');
    toast({ title: 'Limite atualizado!', description: `O novo limite de gasto diário é de $${limitValue.toFixed(2)}.` });
  };
  
  const spendPercentage = limit > 0 ? (dailySpend / limit) * 100 : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign /> Controle de Custos de IA
        </CardTitle>
        <CardDescription>
          Monitore o consumo dos modelos de IA e defina limites de gastos para evitar surpresas.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card/50">
                <CardHeader>
                    <CardTitle className="text-sm font-semibold">Gasto Diário (USD)</CardTitle>
                    <CardDescription>O "Kill Switch" é ativado se o limite for atingido.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold font-mono">${dailySpend.toFixed(4)}</span>
                        <span className="text-lg text-muted-foreground font-mono">/ ${limit.toFixed(2)}</span>
                    </div>
                     <div className="w-full bg-secondary rounded-full h-2.5 mt-2">
                        <div 
                            className={`h-2.5 rounded-full ${spendPercentage > 80 ? 'bg-destructive' : spendPercentage > 60 ? 'bg-health-warning' : 'bg-primary'}`}
                            style={{ width: `${Math.min(spendPercentage, 100)}%` }}
                        ></div>
                    </div>
                </CardContent>
            </Card>
            <Card className="bg-card/50">
                <CardHeader>
                    <CardTitle className="text-sm font-semibold">Definir Limite Diário (USD)</CardTitle>
                </CardHeader>
                <CardContent>
                     <div className="flex gap-2">
                        <Input
                            type="number"
                            placeholder={`Limite atual: $${limit.toFixed(2)}`}
                            value={newLimit}
                            onChange={(e) => setNewLimit(e.target.value)}
                        />
                        <Button onClick={handleSetLimit} disabled={isLoading}>
                            {isLoading ? <Loader2 className="animate-spin" /> : <Save />}
                        </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">A trava de segurança será aplicada a este valor.</p>
                </CardContent>
            </Card>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Log de Requisições de IA</h4>
          <div className="rounded-md border border-border/50 max-h-80 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Horário</TableHead>
                  <TableHead>Modelo</TableHead>
                  <TableHead>Custo (USD)</TableHead>
                  <TableHead>Latência (ms)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.map(log => (
                  <TableRow key={log.id}>
                    <TableCell className="font-mono text-xs">{format(new Date(log.timestamp), 'dd/MM/yy HH:mm:ss')}</TableCell>
                    <TableCell><code className="text-xs font-mono p-1 bg-secondary rounded">{log.modelId}</code></TableCell>
                    <TableCell className="font-mono text-xs">${log.costUSD.toFixed(6)}</TableCell>
                    <TableCell className="font-mono text-xs">{log.latencyMs} ms</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
