'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { ScheduleTask, OptimizationSuggestion } from '@/lib/types';
import { getScheduleOptimizations } from '@/ai/flows/schedule-optimizer-flow';
import { Loader2, Zap } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { parse, format, addDays, differenceInDays, isValid } from 'date-fns';
import { cn } from '@/lib/utils';

const dateParser = (dateStr: string): Date | null => {
    // Tenta analisar o formato 'E dd/MM/yy' (ex: 'Ter 08/07/25')
    let parsedDate = parse(dateStr, 'E dd/MM/yy', new Date());
    if (isValid(parsedDate)) {
        return parsedDate;
    }
    // Fallback para o formato ISO 'yyyy-MM-dd'
    parsedDate = new Date(dateStr);
    if (isValid(parsedDate)) {
        return parsedDate;
    }
    return null;
};

const formatDate = (date: Date): string => {
    return format(date, 'E dd/MM/yy');
};

const ImpactReport = ({ initialEndDate, newEndDate }: { initialEndDate: string, newEndDate: string }) => {
    const initialDate = dateParser(initialEndDate);
    const finalDate = dateParser(newEndDate);

    if (!initialDate || !finalDate) return null;

    const diff = differenceInDays(finalDate, initialDate);

    return (
        <Card className="bg-muted/50 border-primary/30 animate-in fade-in">
            <CardHeader className="p-4">
                <CardTitle className="text-sm font-bold text-primary uppercase flex items-center gap-2">Análise de Impacto (Simulação)</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 space-y-2">
                <div className="text-xs flex justify-between">
                    <span className="text-muted-foreground">Data Final Original:</span>
                    <span className="font-bold">{initialEndDate}</span>
                </div>
                <div className="text-xs flex justify-between">
                    <span className="text-muted-foreground">Nova Data Final (Simulada):</span>
                    <span className="font-bold">{newEndDate}</span>
                </div>
                 <div className="text-xs flex justify-between pt-2 border-t">
                    <span className="text-muted-foreground">Impacto no Prazo:</span>
                    <span className={`font-bold ${diff > 0 ? 'text-destructive' : 'text-health-good'}`}>
                        {diff > 0 ? `+${diff} dias` : `${diff} dias`}
                    </span>
                </div>
            </CardContent>
        </Card>
    );
};


export function StrategySimulator({ scheduleTasks }: { scheduleTasks: ScheduleTask[] }) {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = React.useState(true);
    const [optimizations, setOptimizations] = React.useState<OptimizationSuggestion[]>([]);
    const [selectedTask, setSelectedTask] = React.useState<ScheduleTask | null>(null);
    const [simulatedTasks, setSimulatedTasks] = React.useState<ScheduleTask[]>(scheduleTasks);
    const [simulationResult, setSimulationResult] = React.useState<{initialEndDate: string, newEndDate: string} | null>(null);
    const initialEndDate = React.useMemo(() => scheduleTasks.find(t => t.isSummary)?.end, [scheduleTasks]);

    React.useEffect(() => {
        const fetchOptimizations = async () => {
            try {
                const result = await getScheduleOptimizations({ schedule: scheduleTasks });
                setOptimizations(result.optimizations);
            } catch (error) {
                console.error("Failed to get optimization ideas:", error);
                toast({ variant: 'destructive', title: 'Erro na IA', description: 'Não foi possível buscar sugestões de otimização.' });
            } finally {
                setIsLoading(false);
            }
        };
        fetchOptimizations();
    }, [scheduleTasks, toast]);

    const handleSimulateChange = (taskId: string, newEndDateStr: string) => {
        const newEndDate = new Date(newEndDateStr);
        if (!isValid(newEndDate)) return;

        const originalTask = scheduleTasks.find(t => t.id === taskId);
        const originalEndDate = originalTask ? dateParser(originalTask.end) : null;

        if (!originalTask || !originalEndDate) return;

        const daysDiff = differenceInDays(newEndDate, originalEndDate);
        
        const taskMap = new Map(simulatedTasks.map(t => [t.id, { ...t }]));

        const propagate = (currentTaskId: string, visited: Set<string> = new Set()) => {
            if (visited.has(currentTaskId)) return;
            visited.add(currentTaskId);
            
            for (const task of scheduleTasks) {
                if (task.predecessors?.split(';').map(p => p.trim()).includes(currentTaskId)) {
                    const successor = taskMap.get(task.id);
                    if(successor) {
                        const currentStartDate = dateParser(successor.start);
                        const currentEndDate = dateParser(successor.end);
                        if(currentStartDate) successor.start = formatDate(addDays(currentStartDate, daysDiff));
                        if(currentEndDate) successor.end = formatDate(addDays(currentEndDate, daysDiff));
                        taskMap.set(successor.id, successor);
                        propagate(successor.id, visited);
                    }
                }
            }
        }
        
        // Propagate from the initially changed task
        propagate(taskId);

        // Update the task that was directly changed
        const changedTask = taskMap.get(taskId);
        if(changedTask) {
             const originalStartDate = dateParser(originalTask.start);
             if (originalStartDate) {
                changedTask.start = formatDate(addDays(originalStartDate, daysDiff));
             }
             changedTask.end = formatDate(newEndDate);
             taskMap.set(taskId, changedTask);
        }
        
        const newSimulatedTasks = Array.from(taskMap.values());
        setSimulatedTasks(newSimulatedTasks);
        
        const newFinalDate = newSimulatedTasks.find(t => t.isSummary)?.end;
        if(initialEndDate && newFinalDate) {
            setSimulationResult({initialEndDate, newEndDate: newFinalDate});
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">Simulador de Estratégia de Prazo</CardTitle>
                <CardDescription>Analise sugestões da IA e simule cenários de "what-if" para otimizar o cronograma do projeto.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {isLoading ? (
                        Array.from({ length: 2 }).map((_, i) => (
                             <Card key={i} className="p-4 flex items-center gap-3 bg-muted/50">
                                <Loader2 className="w-5 h-5 text-primary animate-spin"/>
                                <span className="text-sm text-muted-foreground">IA analisando caminho crítico...</span>
                            </Card>
                        ))
                    ) : optimizations.map((opt, i) => (
                        <Card key={i} className="p-4 border-primary/20 bg-card/50">
                            <h4 className="font-bold text-primary flex items-center gap-2 mb-2"><Zap size={16}/> {opt.type}</h4>
                            <p className="text-sm text-muted-foreground mb-3">{opt.suggestion}</p>
                            <div className="flex justify-between items-center text-xs">
                                <span className="font-semibold text-green-400">Ganho: {opt.gain}</span>
                                {opt.costImpact && <span className="text-yellow-400">Custo: {opt.costImpact}</span>}
                            </div>
                        </Card>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t">
                    <div className="md:col-span-2">
                         <h4 className="font-semibold mb-2">Cronograma para Simulação</h4>
                         <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 border rounded-md p-2">
                             {simulatedTasks.filter(t => !t.isSummary && !t.isSubHeader).map(task => (
                                <div key={task.id} className={`p-2 rounded cursor-pointer transition-all ${selectedTask?.id === task.id ? 'bg-primary/10' : 'hover:bg-muted/50'}`} onClick={() => setSelectedTask(task)}>
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium">{task.name}</span>
                                        <span className={`font-mono text-xs ${dateParser(task.end) && initialEndDate && dateParser(initialEndDate) && dateParser(task.end)! > dateParser(initialEndDate)! ? 'text-destructive' : 'text-muted-foreground'}`}>{task.end}</span>
                                    </div>
                                </div>
                            ))}
                         </div>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-semibold">Painel de Simulação</h4>
                         {selectedTask && (
                            <Card className="bg-muted/50">
                                <CardHeader className="p-4">
                                     <CardTitle className="text-sm text-primary uppercase flex items-center gap-2">Ajustar Tarefa</CardTitle>
                                </CardHeader>
                                <CardContent className="p-4 pt-0 space-y-2">
                                    <p className="text-sm font-semibold">{selectedTask.name}</p>
                                    <Label htmlFor="sim-date" className="text-xs">Nova Data de Término</Label>
                                    <Input 
                                      id="sim-date" 
                                      type="date" 
                                      className="bg-background" 
                                      onChange={(e) => handleSimulateChange(selectedTask.id, e.target.value)} 
                                      defaultValue={dateParser(selectedTask.end)?.toISOString().split('T')[0]}
                                    />
                                </CardContent>
                            </Card>
                         )}
                         {simulationResult && (
                             <ImpactReport initialEndDate={simulationResult.initialEndDate} newEndDate={simulationResult.newEndDate} />
                         )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
