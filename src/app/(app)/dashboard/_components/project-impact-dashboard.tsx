'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { StatCard } from '@/components/stat-card';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import type { Task, Ata } from '@/lib/types';
import { BookCopy, ListTodo, CheckCircle2, Bot } from 'lucide-react';
import { HelperTooltip } from '@/components/ui/helper-tooltip';
import { storageService } from '@/services/storageService';

type MonthlyData = {
    month: string;
    geradas: number;
    concluidas: number;
}

export function ProjectImpactDashboard() {
    const [stats, setStats] = React.useState({
        totalMeetings: 0,
        totalAIGeneratedTasks: 0,
        totalCompletedAITasks: 0,
    });
    const [chartData, setChartData] = React.useState<MonthlyData[]>([]);

    React.useEffect(() => {
        // In a real app, this would be a fetch call. Here we use localStorage.
        try {
            const storedAtas = storageService.get<Ata[]>('atasData');
            const storedTasks = storageService.get<Task[]>('tasksData');
            const atas: Ata[] = storedAtas || [];
            const tasks: Task[] = storedTasks || [];
            
            const aiGeneratedTasks = tasks.filter(t => t.isGenerated);
            const completedAITasks = aiGeneratedTasks.filter(t => t.status === 'Concluído' || t.status === 'Arquivado');
            
            setStats({
                totalMeetings: atas.length,
                totalAIGeneratedTasks: aiGeneratedTasks.length,
                totalCompletedAITasks: completedAITasks.length,
            });

            // Prepare data for "Ritmo da Obra" chart
            const monthlyMetrics: Record<string, { geradas: number, concluidas: number }> = {};

            aiGeneratedTasks.forEach(task => {
                const taskDate = new Date(task.date); // Using due date as a proxy
                const monthKey = `${taskDate.getFullYear()}-${(taskDate.getMonth() + 1).toString().padStart(2, '0')}`;
                
                if (!monthlyMetrics[monthKey]) {
                    monthlyMetrics[monthKey] = { geradas: 0, concluidas: 0 };
                }
                monthlyMetrics[monthKey].geradas++;

                if (task.status === 'Concluído' || task.status === 'Arquivado') {
                    monthlyMetrics[monthKey].concluidas++;
                }
            });

            const formattedChartData = Object.entries(monthlyMetrics)
                .map(([key, value]) => ({
                    month: new Date(key + '-02').toLocaleString('default', { month: 'short' }), // Use day 2 to avoid timezone issues
                    ...value,
                }))
                .sort((a, b) => new Date(a.month + ' 1, 2024').getTime() - new Date(b.month + ' 1, 2024').getTime()); // simple sort for demo

            setChartData(formattedChartData);

        } catch (error) {
            console.error("Failed to load dashboard data from localStorage", error);
        }
    }, []);

    const formatCurrency = (value: number) => value.toString();

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Bot className="text-primary"/>
                    Inteligência Analítica de Reuniões
                </CardTitle>
                <CardDescription>
                    Impacto das reuniões processadas pela IA no ritmo de execução dos projetos.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-3">
                    <div className="flex items-center">
                        <StatCard
                          title="Total de Reuniões"
                          value={stats.totalMeetings.toString()}
                          icon={BookCopy}
                          description="Contagem de todas as atas registradas."
                        />
                        <HelperTooltip content="Este número representa o total de atas de reunião salvas no sistema, tanto manuais quanto geradas por IA." />
                    </div>
                     <div className="flex items-center">
                        <StatCard
                          title="Tarefas Geradas via IA"
                          value={stats.totalAIGeneratedTasks.toString()}
                          icon={ListTodo}
                          description="Tarefas criadas a partir de análises de reuniões."
                        />
                        <HelperTooltip content="Total de tarefas que foram sugeridas pela IA durante a análise de uma reunião e aprovadas por um usuário." />
                    </div>
                     <div className="flex items-center">
                        <StatCard
                          title="Tarefas de IA Concluídas"
                          value={stats.totalCompletedAITasks.toString()}
                          icon={CheckCircle2}
                          description="Tarefas geradas por IA que já foram finalizadas."
                        />
                         <HelperTooltip content="Mede a velocidade com que as decisões tomadas em reunião e transformadas em tarefas são efetivamente concluídas." />
                    </div>
                </div>

                <div>
                    <h4 className="font-semibold mb-2">Ritmo da Obra (Tarefas de IA)</h4>
                    <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                            <XAxis
                              dataKey="month"
                              stroke="hsl(var(--muted-foreground))"
                              fontSize={12}
                              tickLine={false}
                              axisLine={false}
                            />
                            <YAxis
                              stroke="hsl(var(--muted-foreground))"
                              fontSize={12}
                              tickLine={false}
                              axisLine={false}
                              allowDecimals={false}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'hsl(var(--background))',
                                    borderColor: 'hsl(var(--border))',
                                }}
                            />
                            <Legend iconType="circle" />
                            <Bar dataKey="geradas" name="Geradas" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="concluidas" name="Concluídas" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
