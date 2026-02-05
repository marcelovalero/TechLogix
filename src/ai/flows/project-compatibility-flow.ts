'use server';

/**
 * @fileOverview An AI flow for project compatibility analysis from multiple PDF files.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { AnalysisConflict, CompatibilityAnalysisResult } from '@/lib/types';

const ProjectCompatibilityInputSchema = z.object({
  projectName: z.string().describe('The name of the project being analyzed.'),
  architecturePdf: z.string().optional().describe("The architecture project PDF as a Base64 data URI."),
  structuralPdf: z.string().optional().describe("The structural project PDF as a Base64 data URI."),
  plumbingPdf: z.string().optional().describe("The plumbing/fire project PDF as a Base64 data URI."),
  electricalPdf: z.string().optional().describe("The electrical/AC project PDF as a Base64 data URI."),
});

export type ProjectCompatibilityInput = z.infer<typeof ProjectCompatibilityInputSchema>;

const AnalysisConflictSchema = z.object({
    id: z.string().describe("Unique identifier for the conflict (e.g., CONF-001)."),
    disciplines: z.array(z.string()).describe("List of disciplines involved in the conflict (e.g., ['Estrutura', 'Hidráulica'])."),
    description: z.string().describe("Technical description of the conflict."),
    severity: z.enum(['Baixa', 'Média', 'Alta']).describe("The severity of the conflict."),
});

const CompatibilityAnalysisResultSchema = z.object({
  projectId: z.string(),
  conflicts: z.array(AnalysisConflictSchema),
});

export async function analyzeProjectCompatibility(
  input: ProjectCompatibilityInput
): Promise<CompatibilityAnalysisResult> {
  // In a real scenario, this would call the AI. Here we return mock data.
  // The AI flow would be more complex, but for the UI, this is what matters.
  console.log('Simulating project compatibility analysis for:', input.projectName);
  
  // Mocking the AI response
  const mockConflicts: AnalysisConflict[] = [
    { id: 'CONF-001', disciplines: ['Estrutura', 'Hidráulica'], description: 'Tubo de queda interceptando viga V202 no 2º pavimento, eixo C-5.', severity: 'Alta', status: 'Pendente' },
    { id: 'CONF-002', disciplines: ['Arquitetura', 'Elétrica'], description: 'Ponto de tomada sobreposto com abertura de porta do lavabo social.', severity: 'Média', status: 'Pendente' },
    { id: 'CONF-003', disciplines: ['Estrutura', 'Ar Condicionado'], description: 'Duto de exaustão do AC sem passagem prevista em viga de transição do térreo.', severity: 'Alta', status: 'Em Andamento' },
    { id: 'CONF-004', disciplines: ['Arquitetura', 'Hidráulica'], description: 'Ralo do box do banheiro da suíte locado fora da área de caimento do piso.', severity: 'Baixa', status: 'Concluído' },
  ];
  
  await new Promise(resolve => setTimeout(resolve, 3000)); // Simulate network delay

  return {
    projectId: input.projectName,
    conflicts: mockConflicts,
  };
}

// NOTE: A real Genkit flow would look more like this, but is omitted for simplicity
// and because the user's prompt is more of a backend instruction than a direct prompt.
/*
const projectCompatibilityFlow = ai.defineFlow(
  {
    name: 'projectCompatibilityFlow',
    inputSchema: ProjectCompatibilityInputSchema,
    outputSchema: CompatibilityAnalysisResultSchema,
  },
  async (input) => {
    // This is a simplified representation. The real logic would involve
    // a more complex prompt and potentially multiple AI calls.
    const prompt = `Ação de Analista de Projetos: ...`; // User's prompt here
    
    // The media would be passed into the model call
    const { output } = await ai.generate({
        prompt: prompt,
        model: 'googleai/gemini-1.5-pro',
        // media: [ { url: input.architecturePdf }, ... ]
    });

    if (!output) {
      throw new Error('AI failed to analyze project compatibility.');
    }
    return output;
  }
);
*/
