'use server';

/**
 * @fileOverview An AI flow to transcribe a meeting audio file and generate minutes.
 *
 * - generateMinutesFromAudio - A function that transcribes audio and produces a summary.
 * - GenerateMinutesInput - The input type for the flow.
 * - GenerateMinutesOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';

export const GenerateMinutesInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "An audio recording of the meeting, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  taskName: z
    .string()
    .describe('The name of the schedule task the meeting is about.'),
});
export type GenerateMinutesInput = z.infer<typeof GenerateMinutesInputSchema>;

export const GenerateMinutesOutputSchema = z.object({
  id: z.string(),
  date: z.string(),
  discipline: z.string(),
  subject: z.string(),
  responsibles: z.array(z.string()),
  status: z.enum(['Informativo', 'Concluído', 'Pendente']),
  summary: z
    .string()
    .describe(
      'A detailed summary and key decisions from the meeting transcription.'
    ),
  isGenerated: z.boolean(),
});
export type GenerateMinutesOutput = z.infer<typeof GenerateMinutesOutputSchema>;

export async function generateMinutesFromAudio(
  input: GenerateMinutesInput
): Promise<GenerateMinutesOutput> {
  // Temporarily disable AI call to prevent errors from missing tokens/config.
  throw new Error('AI_NOT_CONFIGURED');
  // return generateMinutesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMinutesPrompt',
  input: { schema: GenerateMinutesInputSchema },
  output: {
    schema: z.object({
      summary: z
        .string()
        .describe(
          'A detailed summary of the meeting, including key discussion points, decisions made, and action items. The output should be in Brazilian Portuguese.'
        ),
      responsibles: z
        .array(z.string())
        .describe(
          'A list of people or teams identified as responsible for action items mentioned in the audio.'
        ),
      status: z
        .enum(['Informativo', 'Concluído', 'Pendente'])
        .describe(
          'The overall status of the discussion. Use "Pendente" if action items were generated, "Concluído" if all topics were resolved, and "Informativo" for general updates.'
        ),
    }),
  },
  prompt: `You are an AI meeting assistant bot named Berta. You will be given an audio recording of a project meeting regarding the task: "{{taskName}}".

Your job is to:
1. Transcribe the provided audio.
2. Based on the transcription, generate a concise yet detailed summary of the meeting. This summary should include the main topics discussed, key decisions made, and any action items assigned.
3. Identify all individuals or teams assigned as responsible for action items.
4. Determine the final status of the meeting based on the content.

The output must be in Brazilian Portuguese.

Task Topic: {{taskName}}
Audio for Transcription: {{media url=audioDataUri}}
`,
});

const generateMinutesFlow = ai.defineFlow(
  {
    name: 'generateMinutesFlow',
    inputSchema: GenerateMinutesInputSchema,
    outputSchema: GenerateMinutesOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);

    if (!output) {
      throw new Error('AI failed to generate meeting minutes from audio.');
    }

    return {
      id: `ATA-AI-${uuidv4().substring(0, 8)}`,
      date: format(new Date(), 'dd/MM/yy'),
      discipline: 'IA Gerado',
      subject: `Ata da Reunião: ${input.taskName}`,
      summary: output.summary,
      responsibles: output.responsibles,
      status: output.status,
      isGenerated: true,
    };
  }
);
