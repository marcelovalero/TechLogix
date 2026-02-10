'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import {
  TextRefinerInputSchema,
  type TextRefinerInput,
  TextRefinerOutputSchema,
  type TextRefinerOutput,
} from '@/lib/zod-schemas';


const textRefinerFlow = ai.defineFlow(
  {
    name: 'textRefinerFlow',
    inputSchema: TextRefinerInputSchema,
    outputSchema: TextRefinerOutputSchema,
  },
  async ({ userInput }) => {
    const prompt = ai.definePrompt({
      name: 'textRefinerPrompt',
      input: { schema: TextRefinerInputSchema },
      output: { schema: TextRefinerOutputSchema },
      prompt: `
        Atue como um Engenheiro Civil Sénior da Berton OS. 
        Sua tarefa é refinar o apontamento técnico abaixo:
        
        Entrada do Usuário: "{{userInput}}"
        
        Diretrizes:
        1. Use terminologia técnica precisa (ex: em vez de "buraco", use "abertura" ou "shaft").
        2. Corrija gramática e mantenha um tom profissional e impessoal.
        3. Se o texto mencionar falhas, sugira a conformidade com normas NBR pertinentes.
        4. Seja conciso, focando na tríade: O QUE (Problema), ONDE (Localização), COMO (Ação Necessária).
        
        Retorne APENAS um objeto JSON no formato especificado no schema de saída.
      `,
    });
    const { output } = await prompt({ userInput });
    if (!output) {
      throw new Error('A IA falhou em refinar o texto.');
    }
    return output;
  }
);

export async function refineText(input: TextRefinerInput): Promise<TextRefinerOutput> {
  return textRefinerFlow(input);
}
