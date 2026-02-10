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
        prompt: `Aja como um Engenheiro de Compatibilização Sênior e Analista de Projetos Estruturais.
    Sua função é atuar como um Analista de Projetos BIM, realizando uma auditoria técnica em um projeto estrutural em PDF.

    TAREFAS PRINCIPAIS:
    1.  **EXTRAÇÃO DE DADOS:** Extraia uma lista de todos os elementos estruturais visíveis (Vigas, Pilares, Lajes). Para cada um:
        - Nome/ID (ex: V102, P5)
        - Dimensões/Seção (ex: 20x60)
        - Nível de Fundo (Cota Z, se disponível)
        - Mapeie as Coordenadas (X, Y, Z) normalizadas a partir do marco de referência do projeto (0,0).

    2.  **CRUZAMENTO DE DADOS (ANÁLISE DE COMPATIBILIDADE):** Com base nos dados extraídos, realize uma análise de compatibilização preliminar:
        - **ALERTA DE PÉ-DIREITO:** Identifique e alerte se alguma viga invade o pé-direito mínimo (assuma 2.40m abaixo da face inferior da viga, se não especificado).
        - **ALERTA DE SHAFTS:** Verifique se algum elemento estrutural está obstruindo áreas que parecem ser shafts ou passagens verticais.

    FORMATO DE SAÍDA OBRIGATÓRIO:
    Gere um objeto JSON estruturado, aderindo estritamente ao schema de saída fornecido. As coordenadas devem ser numéricas. Não inclua texto explicativo fora da estrutura JSON.

    ARQUIVO PARA ANÁLISE:
    {{media url=pdfDataUri}}`
    });

    const { output } = await prompt(input, { auth: input.apiKey });
    if (!output) {
        throw new Error('A IA falhou em extrair os elementos estruturais.');
    }
    return output;
  }
);
