'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { scheduleTasksSchema } from '@/lib/zod-schemas';

const ScheduleOptimizerInputSchema = z.object({
  schedule: scheduleTasksSchema,
});

const ScheduleOptimizerOutputSchema = z.object({
  optimizations: z.array(
    z.object({
      type: z.enum(['Fast Tracking', 'Crashing']),
      suggestion: z.string().describe("A descrição clara e acionável da otimização sugerida."),
      gain: z.string().describe("A estimativa de ganho de prazo (ex: '5 dias', '1 semana')."),
      costImpact: z.string().optional().describe("O impacto de custo estimado (ex: 'Aumento de 10% em M.O.', 'Nenhum custo extra')."),
    })
  ),
});

export async function getScheduleOptimizations(
  input: z.infer<typeof ScheduleOptimizerInputSchema>
): Promise<z.infer<typeof ScheduleOptimizerOutputSchema>> {
  return scheduleOptimizerFlow(input);
}

const scheduleOptimizerFlow = ai.defineFlow(
  {
    name: 'scheduleOptimizerFlow',
    inputSchema: ScheduleOptimizerInputSchema,
    outputSchema: ScheduleOptimizerOutputSchema,
  },
  async ({ schedule }) => {
    const prompt = ai.definePrompt({
      name: 'scheduleOptimizerPrompt',
      output: { schema: ScheduleOptimizerOutputSchema },
      prompt: `
        Aja como um PMO Sênior, especialista em otimização de cronogramas de construção civil. Analise o seguinte cronograma do MS Project, fornecido em JSON. Seu objetivo é encontrar oportunidades para reduzir o prazo final da obra (Crashing e Fast Tracking).

        **Cronograma:**
        {{{json schedule}}}

        **Diretrizes de Análise:**
        1.  **Caminho Crítico:** Identifique as tarefas no caminho crítico (aquelas onde qualquer atraso impacta diretamente a data final). Suas sugestões devem focar principalmente nessas tarefas.
        2.  **Fast Tracking (Paralelização):** Procure por tarefas sequenciais que poderiam ser parcialmente sobrepostas. Por exemplo, "Iniciar a instalação de drywall no 1º andar enquanto a alvenaria do 2º andar está sendo finalizada". Justifique por que isso é viável.
        3.  **Crashing (Intensificação de Recursos):** Identifique tarefas cuja duração pode ser reduzida com a adição de mais recursos (mão de obra, equipamento). Seja específico. Por exemplo, "Alocar uma segunda equipe para a concretagem da laje do 3º subsolo". Avalie o impacto no custo, se possível (qualitativamente).
        4.  **Relevância:** Forneça no máximo 2 ou 3 sugestões, as mais impactantes e realistas para o contexto de uma obra.

        **Formato de Saída Obrigatório:**
        Gere um objeto JSON que adere estritamente ao schema de saída fornecido, contendo uma lista de otimizações.
      `,
    });

    const { output } = await prompt({ schedule });
    if (!output) {
      throw new Error('AI failed to generate schedule optimizations.');
    }
    return output;
  }
);
