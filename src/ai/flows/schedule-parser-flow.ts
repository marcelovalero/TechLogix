'use server';

/**
 * @fileOverview An AI flow for parsing schedule information from a PDF file.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ScheduleParserInputSchema = z.object({
  pdfDataUri: z
    .string()
    .describe(
      "A PDF file of a project schedule, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ScheduleParserInput = z.infer<typeof ScheduleParserInputSchema>;

const ExtractedTaskSchema = z.object({
    task: z.string().describe("The name or description of the schedule task or milestone."),
    finishDate: z.string().describe("The finish date of the task in YYYY-MM-DD format."),
    responsible: z.string().optional().describe("The person or team responsible for the task."),
});

const ScheduleParserOutputSchema = z.object({
  tasks: z.array(ExtractedTaskSchema).describe("A list of tasks extracted from the schedule PDF."),
});
export type ScheduleParserOutput = z.infer<typeof ScheduleParserOutputSchema>;


export async function parseSchedulePdf(
  input: ScheduleParserInput
): Promise<ScheduleParserOutput> {
  return scheduleParserFlow(input);
}


const scheduleParserFlow = ai.defineFlow(
  {
    name: 'scheduleParserFlow',
    inputSchema: ScheduleParserInputSchema,
    outputSchema: ScheduleParserOutputSchema,
  },
  async (input) => {
    const prompt = ai.definePrompt({
        name: 'scheduleParserPrompt',
        input: { schema: ScheduleParserInputSchema },
        output: { schema: ScheduleParserOutputSchema },
        config: {
            temperature: 0.0,
        },
        prompt: `Aja como um especialista em planejamento e controle de obras (PMO). Sua função é analisar um cronograma de projeto em formato PDF e extrair os dados tabulares principais.

Foco da Extração: Identifique as colunas de "Atividade", "Término" e "Responsáveis". Ignore outras colunas como início, duração, predecessoras, etc.
Formato da Data: Normalize todas as datas de término para o formato YYYY-MM-DD.
Caminho Crítico: Identifique as tarefas que estão no caminho crítico, se indicado no PDF.

PDF para Análise:
{{media url=pdfDataUri}}

Formato de Saída Obrigatório: Gere um objeto JSON estruturado contendo uma lista de tarefas. Cada tarefa deve ter os campos "task", "finishDate", e "responsible" (se disponível). Não inclua texto explicativo fora da estrutura JSON.`
    });

    const { output } = await prompt(input);
    if (!output) {
        throw new Error('A IA falhou em extrair os dados do cronograma.');
    }
    return output;
  }
);
