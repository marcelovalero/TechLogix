'use server';
/**
 * @fileOverview A flow for generating a professional email from a commercial proposal/budget.
 *
 * - generateProposalEmail - A function that generates an email based on budget details.
 * - GenerateProposalEmailInput - The input type for the generateProposalEmail function.
 * - GenerateProposalEmailOutput - The return type for the generateProposalEmail function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const GenerateProposalEmailInputSchema = z.object({
  projectName: z.string().describe('The name of the project.'),
  clientName: z.string().describe('The name of the client receiving the proposal.'),
  clientEmail: z.string().email().describe('The email of the client.'),
  architectName: z.string().describe('The name of the architect responsible.'),
  totalValue: z.string().describe('The total value of the budget, formatted as a number string (e.g., "123.456,78").'),
  version: z.string().describe('The version of the budget (e.g., R01).'),
});
export type GenerateProposalEmailInput = z.infer<typeof GenerateProposalEmailInputSchema>;

export const GenerateProposalEmailOutputSchema = z.object({
  to: z.string().describe('The recipient email address.'),
  subject: z.string().describe('A concise and informative subject line for the email.'),
  body: z.string().describe('The full body of the email, written in a professional and clear tone.'),
});
export type GenerateProposalEmailOutput = z.infer<typeof GenerateProposalEmailOutputSchema>;


export async function generateProposalEmail(input: GenerateProposalEmailInput): Promise<GenerateProposalEmailOutput> {
  // Temporarily disable AI call to prevent errors from missing tokens/config.
  throw new Error('AI_NOT_CONFIGURED');
  // return generateProposalEmailFlow(input);
}


const prompt = ai.definePrompt({
  name: 'generateProposalEmailPrompt',
  input: {schema: GenerateProposalEmailInputSchema},
  output: {schema: GenerateProposalEmailOutputSchema},
  prompt: `Você é um assistente comercial especialista em construção civil. Sua tarefa é redigir um e-mail profissional para enviar uma proposta comercial a um cliente.

**Contexto da Proposta:**
- **Projeto:** {{{projectName}}}
- **Cliente:** {{{clientName}}}
- **Arquiteto(a):** {{{architectName}}}
- **Versão do Orçamento:** {{{version}}}
- **Valor Total:** R$ {{{totalValue}}}

**Instruções para o E-mail:**
1.  **Destinatário (to):** Use o e-mail do cliente: {{{clientEmail}}}.
2.  **Assunto (subject):** Crie um assunto claro. Exemplo: "Proposta Comercial: Projeto {{{projectName}}} - Versão {{{version}}}".
3.  **Corpo (body):** Escreva um e-mail em português do Brasil.
    - Comece com uma saudação cordial (ex: "Prezado(a) {{{clientName}}},").
    - Mencione que está enviando a proposta para o projeto "{{{projectName}}}", conforme solicitado.
    - Informe que o documento detalhado está em anexo (não precisa criar o anexo, apenas mencionar).
    - Destaque o valor total da proposta.
    - Coloque-se à disposição para esclarecer dúvidas.
    - Finalize de forma profissional, com uma despedida cordial.
`,
});

const generateProposalEmailFlow = ai.defineFlow(
  {
    name: 'generateProposalEmailFlow',
    inputSchema: GenerateProposalEmailInputSchema,
    outputSchema: GenerateProposalEmailOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
