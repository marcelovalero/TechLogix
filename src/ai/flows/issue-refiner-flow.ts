'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';

// Define Zod schemas
const IssuePrioritySchema = z.enum(['Baixa', 'Média', 'Alta', 'Crítica']);

export const RefineIssueInputSchema = z.object({
  rawInput: z.string().describe('A descrição informal do problema, como relatado por um engenheiro de campo ou projetista.'),
  imageAttachment: z.string().optional().describe('Uma imagem (print do projeto) como um data URI, mostrando o conflito. Formato: data:image/png;base64,...'),
});
export type RefineIssueInput = z.infer<typeof RefineIssueInputSchema>;

export const RefineIssueOutputSchema = z.object({
  title: z.string().describe('Um título curto e direto para o apontamento, ideal para sistemas de issue tracking.'),
  description: z.string().describe('A descrição técnica e formal do problema, explicando o contexto, as disciplinas envolvidas e o impacto.'),
  suggestion: z.string().describe('Uma sugestão técnica clara para a resolução do conflito, indicando qual disciplina deve agir.'),
  priority: IssuePrioritySchema.describe('A severidade do problema. Se envolver elementos estruturais como viga, pilar ou laje, deve ser "Crítica".'),
  location: z.string().describe('A localização exata do problema no projeto (ex: "5º Pavimento, Eixo C/5, Viga V-102").'),
  disciplines: z.array(z.string()).describe('Uma lista das siglas das disciplinas envolvidas no conflito (ex: ["EST", "HID"]).')
});
export type RefineIssueOutput = z.infer<typeof RefineIssueOutputSchema>;

// The main flow function
const refineIssueFlow = ai.defineFlow(
  {
    name: 'refineIssueFlow',
    inputSchema: RefineIssueInputSchema,
    outputSchema: RefineIssueOutputSchema,
  },
  async (input) => {
    const prompt = ai.definePrompt({
      name: 'refineIssuePrompt',
      input: { schema: RefineIssueInputSchema },
      output: { schema: RefineIssueOutputSchema },
      config: {
        temperature: 0.1,
      },
      prompt: `
        ATUE COMO ENGENHEIRO DE COORDENAÇÃO SÊNIOR DA BERTON.
        Sua função é formalizar um apontamento de projeto bruto em um formato profissional para ser enviado a uma plataforma de gestão como Construflow ou Autodesk Construction Cloud (ACC), seguindo o padrão BIM Collaboration Format (BCF).

        O usuário fornecerá uma entrada bruta (texto) e opcionalmente uma imagem de contexto.

        REGRAS DE PROCESSAMENTO:
        1.  **Título (title):** Crie um título curto, direto e técnico. Ex: "Conflito Viga V-102 vs. Duto de Exaustão".
        2.  **Descrição (description):** Elabore uma descrição formal.
            -   **Contexto:** Descreva o problema de forma clara.
            -   **Disciplinas:** Identifique as disciplinas envolvidas (use siglas: EST, HID, ELE, ARQ, AC).
            -   **Impacto:** Descreva o impacto no cronograma ou na execução (ex: "impede a passagem da tubulação", "requer demolição se executado como está").
        3.  **Localização (location):** Seja específico. Use informações do texto e da imagem para definir o local exato (ex: "5º Pavimento, Bloco B, sob a V-205").
        4.  **Prioridade (priority):** Determine a severidade.
            -   **CRÍTICA:** Se o problema envolve elementos estruturais (viga, pilar, laje), fundação, ou impede o avanço de uma frente de trabalho inteira.
            -   **ALTA:** Se causa retrabalho significativo, mas não para a obra.
            -   **MÉDIA:** Se requer uma decisão de projeto, mas pode ser contornado temporariamente.
            -   **BAIXA:** Questões de documentação ou pequenos ajustes.
        5.  **Sugestão Técnica (suggestion):** Proponha uma ação clara e acionável.
            -   Indique qual disciplina deve agir.
            -   Se possível, sugira uma norma NBR a ser consultada (ex: "Sugestão: Projetista de Estrutura (EST) deve verificar a possibilidade de criar furo na viga com reforço adequado, conforme NBR 6118.").
        
        INPUT DO USUÁRIO:
        -   **Texto Bruto:** {{{rawInput}}}
        {{#if imageAttachment}}
        -   **Imagem de Contexto:** {{media url=imageAttachment}}
        {{/if}}

        Responda estritamente no formato JSON do schema de saída.
      `,
    });

    const { output } = await prompt(input);
    if (!output) {
      throw new Error('A IA falhou em refinar o apontamento.');
    }
    return output;
  }
);

// Exported wrapper function
export async function refineIssue(input: RefineIssueInput): Promise<RefineIssueOutput> {
  return refineIssueFlow(input);
}
