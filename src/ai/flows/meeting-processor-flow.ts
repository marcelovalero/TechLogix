'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { MeetingProcessingResult } from '@/lib/types';

const MeetingProcessorInputSchema = z.object({
  videoUri: z.string().optional().describe('Firebase Storage gs:// or https:// download URL for the video/audio.'),
  transcript: z.string().optional().describe('Optional pre-existing transcript to aid analysis.'),
  apiKey: z.string().optional(),
}).refine(data => data.videoUri || data.transcript, {
  message: "Either videoUri or transcript must be provided.",
});


const SuggestedTaskSchema = z.object({
  title: z.string().describe('O título claro e conciso da tarefa.'),
  description: z.string().describe('Uma descrição detalhada do que precisa ser feito.'),
  assignee: z.string().describe('O nome da pessoa ou equipe responsável pela tarefa.'),
  priority: z.enum(['High', 'Medium', 'Low', 'None']).describe('A prioridade da tarefa (High, Medium, Low, ou None).'),
});

const MeetingProcessorOutputSchema = z.object({
  ata_markdown: z.string().describe('Uma ata completa da reunião em formato Markdown, incluindo um resumo executivo, pontos principais e decisões técnicas.'),
  suggested_tasks: z.array(SuggestedTaskSchema).describe('Uma lista de tarefas acionáveis extraídas da reunião.'),
  warnings: z.array(z.string()).optional().describe('Uma lista de alertas sobre divergências encontradas entre o áudio/vídeo e a transcrição de apoio, ou com o bom senso. Ex: "A ata menciona a aprovação do material X, mas a transcrição indica que a decisão foi adiada."')
});

export async function processMeetingVideo(input: z.infer<typeof MeetingProcessorInputSchema>): Promise<MeetingProcessingResult> {
  const result = await meetingProcessorFlow(input);
  return result;
}

const meetingProcessorFlow = ai.defineFlow(
  {
    name: 'meetingProcessorFlow',
    inputSchema: MeetingProcessorInputSchema,
    outputSchema: MeetingProcessorOutputSchema,
  },
  async ({ videoUri, transcript, apiKey }) => {
    const prompt = ai.definePrompt({
      name: 'meetingProcessorPrompt',
      input: { schema: z.object({ videoUri: z.string().optional(), transcript: z.string().optional() }) },
      output: {
          schema: MeetingProcessorOutputSchema,
      },
      prompt: `Você é um assistente de engenharia sênior e especialista em gestão de projetos na Berton Engenharia. Sua tarefa é analisar o material de uma reunião.

**Regras de Análise:**
1.  **Fonte Principal vs. Apoio:** Use o áudio/vídeo como a fonte principal da verdade para entender o tom, contexto e decisões finais. Use a transcrição fornecida (se houver) como um dicionário de alta precisão para identificar termos técnicos, siglas e nomes próprios corretamente.
2.  **Consolidação de Assuntos:** Se o mesmo tópico (ex: "Atraso na entrega do granito") for discutido em vários momentos, consolide todas as informações e pontos de vista em um único tópico na ata e, se aplicável, em uma única tarefa sugerida. Não crie itens duplicados para o mesmo assunto.
3.  **Detecção de Divergências:** Compare ativamente as informações do áudio/vídeo com a transcrição de apoio. Se detectar uma divergência significativa (ex: o áudio indica que uma decisão foi adiada, mas a transcrição sugere que foi aprovada), adicione uma descrição clara do conflito no array "warnings".
4.  **Análise de Retratação e Mudança de Decisão:** Durante sua análise completa, fique atento a momentos em que os participantes mudam de ideia ou revisam uma decisão anterior. Se uma decisão tomada no início da reunião for explicitamente cancelada ou alterada no final, sua ata final e as tarefas sugeridas devem refletir APENAS a decisão final. No entanto, você DEVE adicionar uma nota no array "warnings" informando sobre a mudança. Exemplo de warning: "A decisão sobre o material X foi inicialmente A, mas alterada para B no final da reunião."

{{#if videoUri}}
Mídia para análise: {{media url=videoUri}}
{{/if}}

{{#if transcript}}
Transcrição de apoio:
{{{transcript}}}
{{/if}}

**Formato de Saída (JSON):**
Seu objetivo é gerar um objeto JSON com três chaves principais: "ata_markdown", "suggested_tasks" e "warnings".

1.  **ata_markdown**: Crie uma ata completa e consolidada da reunião em formato Markdown. O texto deve ser profissional, bem estruturado, e incluir:
    *   Um resumo executivo.
    *   Os principais pontos discutidos (já agrupados por tema).
    *   As decisões técnicas tomadas, com precisão nos termos de engenharia e normas (se mencionadas).

2.  **suggested_tasks**: Extraia um array de tarefas acionáveis. Cada tarefa deve ser um objeto com os seguintes campos:
    *   "title": Um título curto e direto para a tarefa (já consolidado).
    *   "description": Uma descrição clara do que precisa ser feito, resumindo todos os pontos discutidos sobre o tema.
    *   "assignee": O nome da pessoa ou da equipe designada como responsável. Se ninguém for mencionado, atribua à "Equipe de Projeto".
    *   "priority": Classifique a prioridade como "High", "Medium", "Low", ou "None" com base na urgência e importância discutida.

3.  **warnings**: Um array de strings. Adicione aqui apenas as descrições claras das divergências detectadas, se houver alguma. Se não houver divergências, retorne um array vazio.

Seja preciso e objetivo. O resultado do seu trabalho será usado para criar documentos oficiais e tarefas no sistema de gestão da Berton.
`,
    });

    const { output } = await prompt({ videoUri, transcript }, { auth: apiKey });

    if (!output) {
      throw new Error('AI failed to process meeting video.');
    }

    return output;
  }
);
