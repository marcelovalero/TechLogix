'use server';

/**
 * @fileOverview An AI flow to simulate transcribing a meeting and generating minutes.
 *
 * - transcribeMeeting - Simulates joining a meeting and produces a transcription and summary.
 * - TranscribeMeetingInput - The input type for the flow.
 * - TranscribeMeetingOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';

export const TranscribeMeetingInputSchema = z.object({
  taskName: z.string().describe('The name of the schedule task the meeting is about.'),
});
export type TranscribeMeetingInput = z.infer<typeof TranscribeMeetingInputSchema>;

export const TranscribeMeetingOutputSchema = z.object({
    id: z.string(),
    date: z.string(),
    discipline: z.string(),
    subject: z.string(),
    responsibles: z.array(z.string()),
    status: z.enum(['Informativo', 'Concluído', 'Pendente']),
    summary: z.string().describe('A detailed transcription of the meeting discussion.'),
    isGenerated: z.boolean(),
});
export type TranscribeMeetingOutput = z.infer<typeof TranscribeMeetingOutputSchema>;


export async function transcribeMeeting(
  input: TranscribeMeetingInput
): Promise<TranscribeMeetingOutput> {
  return transcribeMeetingFlow(input);
}


const prompt = ai.definePrompt({
  name: 'transcribeMeetingPrompt',
  input: {schema: z.object({ taskName: z.string() })},
  output: {schema: z.object({
      summary: z.string().describe('A realistic, detailed meeting transcription in Brazilian Portuguese with at least two speakers (e.g., "Marcelo:" and "Juliana:") discussing the topic. Be creative and professional.'),
      responsibles: z.array(z.string()).describe('A list of people or teams identified as responsible for action items.'),
      status: z.enum(['Informativo', 'Concluído', 'Pendente']).describe('The overall status of the discussion. Use "Pendente" if action items were generated.'),
  })},
  prompt: `You are an AI meeting assistant bot named Berta. You have just "attended" a meeting regarding the following project task: "{{taskName}}".

Your task is to generate a realistic, detailed meeting transcription in Brazilian Portuguese. The transcription should sound like a natural conversation between at least two project stakeholders, like "Marcelo" and "Juliana". They are discussing the task, its progress, challenges, and next steps.

Based on the generated transcription, also identify the key responsible parties for any action items and determine the meeting's final status.

Task Topic: {{taskName}}
`,
});

const transcribeMeetingFlow = ai.defineFlow(
  {
    name: 'transcribeMeetingFlow',
    inputSchema: TranscribeMeetingInputSchema,
    outputSchema: TranscribeMeetingOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('AI failed to generate meeting transcription.');
    }
    
    return {
        id: `ATA-AI-${uuidv4().substring(0, 8)}`,
        date: format(new Date(), 'dd/MM/yy'),
        discipline: 'IA Gerado',
        subject: `Transcrição da Reunião: ${input.taskName}`,
        summary: output.summary,
        responsibles: output.responsibles,
        status: output.status,
        isGenerated: true,
    };
  }
);
