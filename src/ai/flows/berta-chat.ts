'use server';

/**
 * @fileOverview A chat flow for the Berta AI assistant.
 *
 * - askBerta - A function that handles the chat conversation with Berta.
 * - BertaChatInput - The input type for the askBerta function.
 * - BertaChatOutput - The return type for the askBerta function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit/zod';
import type {Part} from '@genkit-ai/google-genai';

const BertaMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

export const BertaChatInputSchema = z.object({
  history: z
    .array(BertaMessageSchema)
    .describe("The conversation history. The role for the assistant is 'model'."),
  message: z.string().describe("The user's latest message to Berta."),
});
export type BertaChatInput = z.infer<typeof BertaChatInputSchema>;

export const BertaChatOutputSchema = z.object({
  response: z.string().describe("Berta's response to the user."),
});
export type BertaChatOutput = z.infer<typeof BertaChatOutputSchema>;


export async function askBerta(
  input: BertaChatInput
): Promise<BertaChatOutput> {
    return bertaChatFlow(input);
}


const bertaChatFlow = ai.defineFlow(
  {
    name: 'bertaChatFlow',
    inputSchema: BertaChatInputSchema,
    outputSchema: BertaChatOutputSchema,
  },
  async input => {
    const history: Part[] = input.history.map(msg => ({
      text: msg.content,
      role: msg.role as 'user' | 'model',
    }));
    
    const systemInstruction = `You are Berta, a helpful and friendly AI assistant for the Berton project management system. You are an expert on all functions of the system and your goal is to help users be more productive. Be concise in your answers.`;

    const result = await ai.generate({
        model: 'googleai/gemini-2.5-flash',
        prompt: input.message,
        history,
        system: systemInstruction,
    });

    return { response: result.output?.text ?? '' };
  }
);
