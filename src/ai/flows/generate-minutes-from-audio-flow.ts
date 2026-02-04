'use server';

/**
 * @fileOverview An AI flow to transcribe a meeting audio file and generate minutes with action items.
 *
 * - generateMinutesFromAudio - A function that transcribes audio and produces a summary and action plan.
 * - GenerateMinutesInput - The input type for the flow.
 * - GenerateMinutesOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateMinutesInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "An audio recording of the meeting, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  taskName: z
    .string()
    .describe('The name of the schedule task the meeting is about.'),
  apiKey: z.string().optional(),
});
export type GenerateMinutesInput = z.infer<typeof GenerateMinutesInputSchema>;


const ActionItemSchema = z.object({
  tarefa: z.string().describe('A descrição específica da tarefa a ser executada.'),
  responsavel: z.string().describe('O nome da pessoa ou equipe responsável pela tarefa.'),
  prazo: z.string().describe("O prazo sugerido para a tarefa, como '7 dias' ou uma data 'dd/MM/yyyy'."),
});

const GenerateMinutesOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'Um resumo executivo da reunião, incluindo os pontos principais discutidos e as decisões técnicas tomadas.'
    ),
  actionItems: z.array(ActionItemSchema).describe('A lista de ações a serem tomadas.'),
});
export type GenerateMinutesOutput = z.infer<typeof GenerateMinutesOutputSchema>;


export async function generateMinutesFromAudio(
  input: GenerateMinutesInput
): Promise<GenerateMinutesOutput> {
  return generateMinutesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMinutesPrompt',
  input: { schema: GenerateMinutesInputSchema },
  output: {
    schema: GenerateMinutesOutputSchema,
  },
  prompt: `Você é o Assistente de Engenharia da Berton. Sua especialidade é analisar gravações de reuniões técnicas e de projeto no setor de construção civil. Seja preciso com termos de engenharia e normas NBR.

Analise este arquivo de reunião sobre o tópico: "{{taskName}}".

Sua tarefa é:
1.  Transcrever os pontos principais e as decisões técnicas mais importantes que foram tomadas. Gere um resumo executivo claro e conciso.
2.  Extrair uma lista de tarefas (plano de ação) no formato JSON. Cada item da lista deve conter os campos: "tarefa", "responsavel", "prazo".

Áudio para Análise: {{media url=audioDataUri}}
`,
});

const generateMinutesFlow = ai.defineFlow(
  {
    name: 'generateMinutesFlow',
    inputSchema: GenerateMinutesInputSchema,
    outputSchema: GenerateMinutesOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input, { auth: input.apiKey });

    if (!output) {
      throw new Error('AI failed to generate meeting minutes from audio.');
    }

    return {
      summary: output.summary,
      actionItems: output.actionItems,
    };
  }
);
