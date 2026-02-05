'use server';

/**
 * @fileOverview An AI flow for project compatibility analysis from multiple PDF files.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { AnalysisConflict, CompatibilityAnalysisResult } from '@/lib/types';
import type { Part } from '@genkit-ai/google-genai';


const ProjectCompatibilityInputSchema = z.object({
  projectName: z.string().describe('The name of the project being analyzed.'),
  architecturePdf: z.string().optional().describe("The architecture project PDF as a Base64 data URI."),
  structuralPdf: z.string().optional().describe("The structural project PDF as a Base64 data URI."),
  plumbingPdf: z.string().optional().describe("The plumbing/fire project PDF as a Base64 data URI."),
  electricalPdf: z.string().optional().describe("The electrical/AC project PDF as a Base64 data URI."),
});

export type ProjectCompatibilityInput = z.infer<typeof ProjectCompatibilityInputSchema>;

const AIAnalysisConflictSchema = z.object({
    id: z.string().describe("Unique identifier for the conflict (e.g., CONF-001)."),
    disciplines: z.array(z.string()).describe("List of discipline acronyms involved in the conflict (e.g., ['EST', 'HID'])."),
    description: z.string().describe("Clear, objective technical description of the conflict, grouped by location if possible."),
    severity: z.enum(['Baixa', 'Média', 'Alta']).describe("The severity of the conflict's impact on execution."),
});

const AICompatibilityAnalysisResultSchema = z.object({
  conflicts: z.array(AIAnalysisConflictSchema),
});


const projectCompatibilityFlow = ai.defineFlow(
  {
    name: 'projectCompatibilityFlow',
    inputSchema: ProjectCompatibilityInputSchema,
    outputSchema: AICompatibilityAnalysisResultSchema,
  },
  async (input) => {
    
    const media_parts: Part[] = [];
    if (input.architecturePdf) media_parts.push({ media: { url: input.architecturePdf }});
    if (input.structuralPdf) media_parts.push({ media: { url: input.structuralPdf }});
    if (input.plumbingPdf) media_parts.push({ media: { url: input.plumbingPdf }});
    if (input.electricalPdf) media_parts.push({ media: { url: input.electricalPdf }});

    const prompt = `DIRETRIZ DE PROCESSAMENTO EXECUTIVO (VISÃO POR EXCEÇÃO):

    Sua única função é atuar como um engenheiro especialista em compatibilização, analisando um conjunto de pranchas de projeto em PDF.

    **REGRAS DE PROCESSAMENTO:**

    1.  **Processamento em Lote:** Analise TODAS as pranchas fornecidas em memória. Sua análise deve ser silenciosa, sem saídas intermediárias.
    2.  **Foco em Divergências:** Reporte APENAS as interferências, conflitos e inconsistências. Itens que estão corretos devem ser ignorados no relatório final.
    3.  **Agrupamento Inteligente:** Se múltiplos conflitos idênticos ou similares (ex: furos em vigas) ocorrerem no mesmo pavimento ou área, agrupe-os em um único apontamento. Exemplo: "Múltiplos furos para passagem de dutos de exaustão em vigas V-301 a V-305 no 5º Pavimento, sem reforço estrutural previsto. Disciplinas envolvidas: EST, EXA."
    4.  **Localização Precisa:** Para cada conflito, especifique a localização da forma mais clara possível (ex: "3º Subsolo, rampa de acesso, eixo C/5" ou "Pavimento Tipo, Banheiro Suíte, parede divisa com dormitório").

    **FORMATO DE SAÍDA OBRIGATÓRIO:**

    Sua resposta DEVE ser um objeto JSON que adere estritamente ao schema de saída fornecido. Gere um array de "conflitos", onde cada conflito contém:

    -   \`id\`: Um identificador único no formato "CONF-XXX".
    -   \`disciplines\`: Um array com as siglas das disciplinas envolvidas (ex: ['EST', 'HID']).
    -   \`description\`: A descrição técnica do conflito, já agrupada se aplicável.
    -   \`severity\`: A classificação da gravidade como 'Baixa', 'Média' ou 'Alta', baseada no impacto para a execução da obra.

    Se nenhum conflito for encontrado, retorne um array de conflitos vazio.`;

    const { output } = await ai.generate({
        model: 'googleai/gemini-1.5-pro',
        prompt: [
            { text: prompt },
            ...media_parts
        ],
        output: {
            schema: AICompatibilityAnalysisResultSchema,
        },
        config: {
            temperature: 0.1,
        }
    });
    
    if (!output) {
      throw new Error('AI failed to analyze project compatibility.');
    }
    
    return output;
  }
);

export async function analyzeProjectCompatibility(
  input: ProjectCompatibilityInput
): Promise<CompatibilityAnalysisResult> {
  const result = await projectCompatibilityFlow(input);

  const conflictsWithStatus: AnalysisConflict[] = result.conflicts.map(c => ({
      ...c,
      status: 'Pendente'
  }));

  return {
      projectId: input.projectName,
      conflicts: conflictsWithStatus
  };
}
