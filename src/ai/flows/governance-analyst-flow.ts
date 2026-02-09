'use server';

/**
 * @fileOverview An AI flow for governance analysis of project tasks.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { tasksSchema } from '@/lib/zod-schemas';
import type { GovernanceAnalysisResult } from '@/lib/types';
import { format } from 'date-fns';

const GovernanceInputSchema = z.object({
    tasks: tasksSchema,
    currentDate: z.string().describe("A data atual no formato YYYY-MM-DD para calcular os atrasos."),
});

const GovernanceOutputSchema = z.object({
  criticalActions: z.array(z.object({
    taskId: z.string().describe("O ID da tarefa crítica."),
    subject: z.string().describe("O título da tarefa."),
    daysOverdue: z.number().describe("O número de dias que a tarefa está atrasada."),
    responsible: z.string().describe("O principal responsável pela tarefa.")
  })).describe("Lista de ações críticas que estão paradas (status 'Aberto' ou 'Pendente') e com prazo vencido há mais de 3 dias."),
  deadlineRisks: z.array(z.object({
    taskId: z.string().describe("O ID da tarefa em risco."),
    subject: z.string().describe("O título da tarefa."),
    responsible: z.string().describe("O principal responsável pela tarefa."),
    dueDate: z.string().describe("A data de vencimento da tarefa.")
  })).describe("Lista de riscos de prazo. Priorize tarefas com status 'Aberto' ou 'Em Andamento', prioridade 'High' e prazo vencendo nos próximos 7 dias."),
  unassignedTasks: z.array(z.object({
    taskId: z.string().describe("O ID da tarefa sem responsável."),
    subject: z.string().describe("O título da tarefa sem responsável.")
  })).describe("Lista de tarefas que não possuem um responsável atribuído (o array 'responsibles' está vazio)."),
  suggestedMessage: z.string().describe("Uma mensagem diplomática, curta e profissional para cobrar o responsável pela tarefa mais crítica (o primeiro item da lista de criticalActions ou deadlineRisks). A mensagem deve ser em português."),
});

export async function analyzeGovernance(
  input: z.infer<typeof GovernanceInputSchema>
): Promise<GovernanceAnalysisResult> {
  return governanceAnalystFlow(input);
}


const governanceAnalystFlow = ai.defineFlow(
  {
    name: 'governanceAnalystFlow',
    inputSchema: GovernanceInputSchema,
    outputSchema: GovernanceOutputSchema,
  },
  async (input) => {
    const prompt = ai.definePrompt({
        name: 'governanceAnalystPrompt',
        input: { schema: GovernanceInputSchema },
        output: { schema: GovernanceOutputSchema },
        config: {
            temperature: 0.1,
        },
        prompt: `Você é um Especialista em Governança de Engenharia. Analise a seguinte lista de tarefas do Logbook, que está em formato JSON. A data atual é {{currentDate}}.

Tarefas:
{{{json tasks}}}

Sua tarefa é identificar:
1. Ações críticas: Tarefas com status "Aberto" ou "Pendente" cujo prazo ('date') já passou há mais de 3 dias em relação à data atual.
2. Riscos de prazo: Tarefas com status "Aberto" ou "Em Andamento" e prioridade "High", cujo prazo ('date') está para vencer nos próximos 7 dias.
3. Tarefas sem responsável: Tarefas que não possuem um responsável atribuído (o array 'responsibles' está vazio).
4. Mensagem Sugerida: Com base na tarefa mais crítica (o primeiro item da lista de ações críticas, se houver, ou o primeiro item da lista de riscos de prazo), sugira uma mensagem diplomática, curta e profissional em português para cobrar o responsável. Exemplo: "Olá [Responsável], tudo bem? Gostaria de verificar o andamento da tarefa '[Título da Tarefa]', pois ela é crítica para o cronograma. Há algo em que possamos ajudar?".

Responda estritamente no formato JSON solicitado.`
    });

    const { output } = await prompt(input);
    if (!output) {
        throw new Error('A IA falhou em analisar a governança.');
    }
    return output;
  }
);
