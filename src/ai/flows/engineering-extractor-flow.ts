'use server';

/**
 * @fileOverview An AI flow for structural engineering analysis from PDF files.
 *
 * - extractStructuralElements - A function that handles the structural element extraction.
 * - EngineeringExtractorInput - The input type for the function.
 * - EngineeringExtractorOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const EngineeringExtractorInputSchema = z.object({
  pdfDataUri: z
    .string()
    .describe(
      "A PDF file of a structural project, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  apiKey: z.string().optional(),
});
export type EngineeringExtractorInput = z.infer<typeof EngineeringExtractorInputSchema>;

const StructuralElementSchema = z.object({
    name: z.string().describe("Nome da viga (ex: V102)"),
    section: z.string().describe("Seção da viga (ex: 20x60)"),
    level: z.string().describe("Nível de Fundo (Cota Z)"),
    coordinates: z.object({
        x: z.number().describe("Coordenada X"),
        y: z.number().describe("Coordenada Y"),
        z: z.number().describe("Coordenada Z (nível)"),
    })
});

const EngineeringExtractorOutputSchema = z.object({
  elements: z.array(StructuralElementSchema).describe("Tabela de elementos estruturais extraídos do PDF."),
  slabs: z.array(z.object({
      thickness: z.string().describe("Espessura da laje"),
      recess: z.string().optional().describe("Rebaixo da laje, se houver"),
  })).describe("Lista de lajes identificadas com espessuras e rebaixos.")
});
export type EngineeringExtractorOutput = z.infer<typeof EngineeringExtractorOutputSchema>;

export async function extractStructuralElements(
  input: EngineeringExtractorInput
): Promise<EngineeringExtractorOutput> {
  return engineeringExtractorFlow(input);
}

const engineeringExtractorFlow = ai.defineFlow(
  {
    name: 'engineeringExtractorFlow',
    inputSchema: EngineeringExtractorInputSchema,
    outputSchema: EngineeringExtractorOutputSchema,
  },
  async (input) => {
    const prompt = ai.definePrompt({
        name: 'engineeringExtractorPrompt',
        input: { schema: EngineeringExtractorInputSchema },
        output: { schema: EngineeringExtractorOutputSchema },
        config: {
            temperature: 0.0,
        },
        prompt: `Aja como um Engenheiro de Compatibilização (BIM Manager) e Analista de Projetos Estruturais. Sua função é atuar como um Analista de Projetos BIM, ignorando camadas de texto irrelevantes para extrair a geometria dos elementos e identificar inconsistências críticas.

Filtro de Disciplina: Analise este PDF focando exclusivamente nos elementos estruturais. Ignore textos que não sejam cotas ou nomes de peças.
Ponto de Referência: Localize o Marco de Referência (Eixo X/Y) indicado no projeto. Todos os dados devem ser normalizados para este Ponto de Inserção (0,0).
{{media url=pdfDataUri}}

TAREFAS:
1.  **Extração de Vigas:** Liste todas as vigas visíveis, identificando:
    - Nome (ex: V102)
    - Seção (ex: 20x60)
    - Nível de Fundo (Cota Z)
    - Coordenadas (X, Y, Z) normalizadas com base no ponto de referência.
2.  **Identificação de Lajes:** Identifique as espessuras de laje e os rebaixos (se houver).
3.  **ALERTA DE COMPATIBILIDADE:** Compare a geometria extraída com premissas básicas de arquitetura. Identifique e alerte se alguma viga invade o pé-direito mínimo (assumir 2.40m abaixo da face inferior da viga se não especificado) ou obstrui áreas que parecem ser shafts ou passagens verticais.

Formato de Saída Obrigatório: Gere um objeto JSON estruturado, aderindo estritamente ao schema de saída fornecido. As coordenadas devem ser numéricas e normalizadas em relação ao marco de referência. Não inclua texto explicativo fora da estrutura JSON.`
    });

    const { output } = await prompt(input, { auth: input.apiKey });
    if (!output) {
        throw new Error('A IA falhou em extrair os elementos estruturais.');
    }
    return output;
  }
);
