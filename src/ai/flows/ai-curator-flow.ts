'use server';

/**
 * @fileOverview An AI flow that acts as a curator for AI tools.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AICuratorInputSchema = z.object({
  topic: z.string().describe('The category or topic of AI tools the user is interested in (e.g., "Transcrição de áudio", "Visão Computacional para construção").'),
  apiKey: z.string().optional(),
});
export type AICuratorInput = z.infer<typeof AICuratorInputSchema>;

const AICuratorOutputSchema = z.object({
  response: z.string().describe('A curated list of AI tools with descriptions, tags, and estimated costs.'),
});
export type AICuratorOutput = z.infer<typeof AICuratorOutputSchema>;

export async function getAIToolSuggestions(
  input: AICuratorInput
): Promise<AICuratorOutput> {
  return aiCuratorFlow(input);
}

const aiCuratorFlow = ai.defineFlow(
  {
    name: 'aiCuratorFlow',
    inputSchema: AICuratorInputSchema,
    outputSchema: AICuratorOutputSchema,
  },
  async (input) => {
    const prompt = `
      ATUE COMO UM ESPECIALISTA EM IA E ARQUITETO DE SOLUÇÕES PARA A INDÚSTRIA DA CONSTRUÇÃO CIVIL.

      Sua tarefa é pesquisar e ranquear as melhores ferramentas de IA para o seguinte tópico: "${input.topic}".

      Para cada ferramenta, forneça:
      1.  **Nome da Ferramenta:**
      2.  **Breve Descrição:** Um resumo conciso do que a ferramenta faz e seu principal benefício.
      3.  **Tags de Classificação:** Use as tags #Produtividade, #Engenharia, #Financeiro, ou #Design para classificar o uso principal da ferramenta.
      4.  **Custo Estimado:** Classifique como 'Free', 'Freemium', 'Pro (pago)' ou 'Enterprise'.

      Formate a resposta de forma clara e organizada. Use seu conhecimento e capacidade de pesquisa para fornecer as sugestões mais relevantes e atuais.
    `;

    const result = await ai.generate({
      prompt: prompt,
      model: 'googleai/gemini-1.5-pro', // Using a powerful model capable of complex reasoning and implicit search
      auth: input.apiKey,
    });

    return { response: result.text ?? 'Não foi possível encontrar sugestões.' };
  }
);
