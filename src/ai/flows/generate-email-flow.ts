'use server';
/**
 * @fileOverview A flow for generating a professional email from a task.
 *
 * - generateEmailFromTask - A function that generates an email based on task details.
 * - GenerateEmailInput - The input type for the generateEmailFromTask function.
 * - GenerateEmailOutput - The return type for the generateEmailFromTask function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssigneeSchema = z.object({
  name: z.string(),
  email: z.string().email(),
});

export const GenerateEmailInputSchema = z.object({
  title: z.string().describe('The title of the task.'),
  project: z.string().describe('The project the task belongs to.'),
  description: z.string().describe('A detailed description of the task.'),
  responsible: z.string().describe('The person or entity responsible for the task.'),
  dueDate: z.string().describe('The due date for the task.'),
  assignees: z.array(AssigneeSchema).describe('A list of people assigned to the task, with their names and emails.'),
});
export type GenerateEmailInput = z.infer<typeof GenerateEmailInputSchema>;

export const GenerateEmailOutputSchema = z.object({
  to: z.string().describe('A comma-separated list of recipient email addresses.'),
  subject: z.string().describe('A concise and informative subject line for the email.'),
  body: z.string().describe('The full body of the email, written in a professional and clear tone.'),
});
export type GenerateEmailOutput = z.infer<typeof GenerateEmailOutputSchema>;


export async function generateEmailFromTask(input: GenerateEmailInput): Promise<GenerateEmailOutput> {
  // Temporarily disable AI call to prevent errors from missing tokens/config.
  throw new Error('AI_NOT_CONFIGURED');
  // return generateEmailFlow(input);
}


const prompt = ai.definePrompt({
  name: 'generateEmailPrompt',
  input: {schema: GenerateEmailInputSchema},
  output: {schema: GenerateEmailOutputSchema},
  prompt: `Você é um assistente de gestão de projetos especialista em comunicação. Sua tarefa é redigir um e-mail profissional e claro a partir dos detalhes de uma tarefa.

O e-mail deve ser direcionado às pessoas envolvidas (assignees) e resumir a tarefa de forma introdutória.

**Contexto da Tarefa:**
- **Projeto:** {{{project}}}
- **Tarefa:** {{{title}}}
- **Descrição:** {{{description}}}
- **Responsável:** {{{responsible}}}
- **Prazo:** {{{dueDate}}}
- **Envolvidos:**
{{#each assignees}}
  - {{name}} ({{email}})
{{/each}}

**Instruções para o E-mail:**
1.  **Destinatários (to):** Use os e-mails de todos os envolvidos (assignees), separados por vírgula.
2.  **Assunto (subject):** Crie um assunto claro e conciso. Inclua o nome do projeto e o título da tarefa. Exemplo: "[{{project}}] - Acompanhamento da Tarefa: {{{title}}}".
3.  **Corpo (body):** Escreva um e-mail em português do Brasil. Comece com uma saudação cordial (ex: "Olá equipe,"). Apresente a tarefa, seu objetivo, o responsável e o prazo. Finalize de forma profissional. Seja breve e direto.
`,
});

const generateEmailFlow = ai.defineFlow(
  {
    name: 'generateEmailFlow',
    inputSchema: GenerateEmailInputSchema,
    outputSchema: GenerateEmailOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
