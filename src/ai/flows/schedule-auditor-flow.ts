'use server';

/**
 * @fileOverview An AI flow for schedule auditing and performance analysis.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { ScheduleTask, ScheduleAuditResult } from '@/lib/types';
import { scheduleTasksSchema } from '@/lib/zod-schemas';

const ScheduleAuditorOutputSchema = z.object({
  logicErrors: z.array(z.object({
    taskId: z.string().describe("ID da tarefa com inconsistência."),
    taskName: z.string().describe("Nome da tarefa com inconsistência."),
    errorType: z.enum(['Tarefa Solta', 'Restrição Fixa']).describe("Tipo de erro lógico encontrado ('Tarefa Solta' ou 'Restrição Fixa')."),
    description: z.string().describe("Descrição do erro e seu impacto potencial.")
  })).describe("Lista de falhas lógicas encontradas no cronograma."),
  impactPrediction: z.string().describe("Um sumário executivo prevendo o impacto geral dos atrasos e riscos no prazo final do projeto. Ex: 'O atraso no projeto de HID pode impactar a entrega final em X dias.'"),
  designerRanking: z.array(z.object({
    name: z.string().describe("Nome do recurso/projetista."),
    rating: z.number().min(0).max(10).describe("Nota de performance de 0 a 10, baseada em cumprimento de prazo e retrabalho (revisões)."),
    onTimePercentage: z.number().min(0).max(100).describe("Percentual de tarefas entregues no prazo da baseline."),
    reworkIndex: z.number().describe("Índice de retrabalho, baseado na quantidade de revisões da tarefa."),
    notes: z.string().describe("Observações sobre a performance, como 'Entrega rápido, mas gera conflitos' ou 'Entrega no prazo com alta qualidade'.")
  })).describe("Ranking de performance dos projetistas envolvidos.")
});

const ScheduleAuditorInputSchema = z.object({
    schedule: scheduleTasksSchema
});


export async function auditSchedule(
  input: { schedule: ScheduleTask[] }
): Promise<ScheduleAuditResult> {
  return scheduleAuditorFlow(input);
}


const scheduleAuditorFlow = ai.defineFlow(
  {
    name: 'scheduleAuditorFlow',
    inputSchema: ScheduleAuditorInputSchema,
    outputSchema: ScheduleAuditorOutputSchema,
  },
  async ({ schedule }) => {
    const prompt = ai.definePrompt({
      name: 'scheduleAuditorPrompt',
      output: { schema: ScheduleAuditorOutputSchema },
      prompt: `
        Aja como um Gestor de Planejamento (PMO) e Especialista em MS Project. Sua função é auditar o cronograma de um projeto de construção civil, identificar falhas de lógica e medir a performance histórica dos projetistas.

        O cronograma é fornecido como um array de objetos JSON. Analise a estrutura de tarefas, incluindo predecessoras, durações e datas de início/fim da baseline e atuais.

        **Diretrizes de Auditoria (Inconsistências Lógicas):**
        1.  **Tarefas "Soltas":** Identifique todas as tarefas que não possuem predecessoras (campo 'predecessors'), exceto as tarefas iniciais do projeto. Descreva por que isso é um risco.
        2.  **Restrições Fixas:** Embora o JSON não tenha um campo explícito como "Must Start On", identifique tarefas cujas datas de início ('start') parecem manuais e não seguem a lógica das predecessoras. Se uma tarefa começa muito depois do término de sua predecessora sem razão aparente (folga grande), sinalize como uma potencial restrição manual arriscada.
        3.  **Caminho Crítico e Riscos:** Identifique a sequência de tarefas que determina a data final do projeto (caminho crítico). Se uma tarefa de "Aprovação" ou uma tarefa de um projetista com alto 'revisionCount' está neste caminho, descreva isso como um ALERTA DE ALTO RISCO na sua análise de impacto.

        **Diretrizes de Estatística (Análise de Performance):**
        1.  **Baseline vs. Real:** Para cada recurso (projetista), calcule a porcentagem de tarefas que foram concluídas dentro do prazo da baseline (comparar 'end' com 'baselineEnd').
        2.  **Frequência de Mudança:** Use o campo 'revisionCount' como um índice de retrabalho. Recursos com 'revisionCount' alto em várias tarefas têm um alto índice de retrabalho.
        3.  **Ranking de Projetista:** Crie um ranking para cada recurso (ARQ, EST, etc.). A nota (0-10) deve ser uma combinação do percentual de entrega no prazo e do índice de retrabalho (muitas revisões diminuem a nota). Forneça notas concisas sobre a performance.

        **Formato de Saída Obrigatório:**
        Gere um objeto JSON que adere estritamente ao schema de saída fornecido.
        - **logicErrors:** Uma lista detalhada das inconsistências lógicas.
        - **impactPrediction:** Um parágrafo resumindo o impacto geral no projeto.
        - **designerRanking:** A tabela de performance dos projetistas.
      `,
    });

    const { output } = await prompt({ schedule });
    if (!output) {
      throw new Error('AI failed to audit the schedule.');
    }
    return output;
  }
);
