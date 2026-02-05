'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { MeetingProcessingResult } from '@/lib/types';

const PreviousContextSchema = z.object({
    summary: z.string().describe("Resumo das decisões e discussões dos blocos anteriores."),
    tasks: z.array(z.string()).describe("Lista dos títulos das tarefas que já foram criadas nos blocos anteriores."),
    glossary: z.record(z.string()).describe("Um glossário de nomes próprios e termos técnicos já identificados para manter a consistência.")
}).optional();

const MeetingProcessorInputSchema = z.object({
  videoUri: z.string().optional().describe('Firebase Storage gs:// or https:// download URL for the video/audio.'),
  transcript: z.string().optional().describe('Optional pre-existing transcript to aid analysis.'),
  apiKey: z.string().optional(),
  partNumber: z.number().optional().describe("O número da parte/bloco da reunião que está sendo analisada (ex: 2 de 5)."),
  previousContext: PreviousContextSchema.describe("O contexto dos blocos anteriores da reunião para garantir consistência e evitar duplicidade."),
}).refine(data => data.videoUri || data.transcript, {
  message: "Either videoUri or transcript must be provided.",
});


const SuggestedTaskSchema = z.object({
  title: z.string().describe('O título claro e conciso da tarefa.'),
  description: z.string().describe('Uma descrição detalhada do que precisa ser feito.'),
  assignee: z.string().describe('O nome da pessoa ou equipe responsável pela tarefa.'),
  priority: z.enum(['High', 'Medium', 'Low', 'None']).describe('A prioridade da tarefa (High, Medium, Low, ou None).'),
  is_final_decision: z.boolean().optional().describe('Indica se esta tarefa/decisão foi confirmada com uma expressão de consenso final, como "então fica decidido que..." ou "aprovado".'),
  pending_conclusion: z.boolean().optional().describe('Marque como `true` se o tópico foi iniciado mas não concluído neste bloco, indicando que deve ser reavaliado no próximo bloco de análise.')
});

const MeetingProcessorOutputSchema = z.object({
  ata_markdown: z.string().describe('Uma ata completa da reunião em formato Markdown, incluindo um resumo executivo, pontos principais e decisões técnicas.'),
  suggested_tasks: z.array(SuggestedTaskSchema).describe('Uma lista de tarefas acionáveis extraídas da reunião.'),
  warnings: z.array(z.string()).optional().describe('Uma lista de alertas sobre divergências encontradas entre o áudio/vídeo e a transcrição de apoio, ou com o bom senso. Ex: "A ata menciona a aprovação do material X, mas a transcrição indica que a decisão foi adiada."'),
  projectImpacts: z.array(z.string()).optional().describe('Lista de disciplinas ou pranchas de projeto que precisam ser revisadas com base nas decisões da reunião.')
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
  async ({ videoUri, transcript, apiKey, partNumber, previousContext }) => {
    const prompt = ai.definePrompt({
      name: 'meetingProcessorPrompt',
      input: { schema: MeetingProcessorInputSchema },
      output: {
          schema: MeetingProcessorOutputSchema,
      },
      config: {
          temperature: 0.2,
      },
      prompt: `Aja como um Secretário Executivo de Engenharia. Sua prioridade máxima é extrair decisões definitivas ('martelo batido') e tarefas acionáveis de transcrições de reuniões. Sua tarefa é analisar o material de uma reunião, que será entregue em blocos, simulando um streaming. Você tem a capacidade de 'lembrar' dos blocos anteriores para criar uma análise final coesa e inteligente.

**Contexto do Input:** Você receberá uma trilha de áudio extraída de uma reunião de obra ou uma transcrição em texto puro. O vídeo original, se houver, foi removido para otimizar a velocidade, portanto, foque 100% no conteúdo falado. Use seu contexto para refinar a interpretação de termos técnicos que possam soar parecidos (ex: distinguir "viga" de "bica", "cota" de "porta"). Se receber apenas texto, trate-o como a fonte absoluta da verdade.

{{#if partNumber}}
**Parte da Reunião:** Você está analisando a Parte {{partNumber}}.
{{/if}}

**Regras de Análise:**

1.  **Foco Imediato & Fonte da Verdade:** Sua prioridade é identificar imediatamente: Datas, Participantes e Decisões. Use o áudio como fonte primária e a transcrição como apoio. Se apenas a transcrição for fornecida, ela é a fonte principal. Procure por frases-chave que indiquem ação, como "Ficou definido que...", "Fulano precisa revisar...", "Aprovado", etc.

2.  **Continuidade e Contexto Encadeado (MEMÓRIA):**
    {{#if previousContext}}
    Você recebeu o contexto de partes anteriores desta mesma reunião. USE ESTA MEMÓRIA para dar continuidade à análise.
    *   **Resumo Anterior:** {{{previousContext.summary}}}
    *   **Tarefas Já Criadas:** {{#each previousContext.tasks}} - {{this}} {{/each}}
    *   **Glossário de Termos:** {{#each previousContext.glossary}} - {{@key}}: {{this}} {{/each}}

    Sua tarefa é continuar a análise a partir deste ponto.
    *   **Deduplicação Inteligente:** NÃO crie tarefas ou itens de ata que já foram registrados no contexto anterior. Se um tópico for rediscutido, apenas adicione novas informações à descrição da tarefa existente, ou ignore se for uma mera repetição.
    *   **Consistência:** Mantenha a consistência nos nomes de pessoas, projetos e termos técnicos usando o glossário.
    *   **Frases Interrompidas:** Se uma frase ou ideia foi claramente interrompida no final do bloco anterior, tente completá-la com o início deste novo bloco.
    {{else}}
    Esta é a primeira parte da análise. Crie o glossário inicial e estabeleça a base para os próximos blocos.
    {{/if}}

3.  **Consolidação de Assuntos (Dentro do bloco atual):** Se o mesmo tópico for discutido em vários momentos DENTRO DESTE BLOCO, consolide as informações em um único tópico na ata e uma única tarefa sugerida.

4.  **Detecção de Divergências:** Compare ativamente as informações do áudio com a transcrição de apoio (se houver). Se detectar uma divergência, adicione uma descrição clara no array "warnings".

5.  **Análise de Retratação e Mudança de Decisão:** Se uma decisão tomada no início da reunião for explicitamente cancelada ou alterada no final, sua ata final e as tarefas devem refletir APENAS a decisão final. Se uma decisão com "Martelo Batido" for reaberta, adicione um "warning" de alta prioridade: "ALERTA DE REVISÃO: A decisão '[Título da decisão original]' foi reaberta e modificada."

6.  **Detecção de "Martelo Batido" (Decisão Final):** Monitore por expressões como "Então fica decidido que...", "Fechamos assim então:", "Ok, aprovado.", etc. Quando identificar, sete o campo "is_final_decision" como \`true\` para essa tarefa.

7.  **Detecção de "Assunto em Aberto":** Se um tópico relevante começou a ser discutido mas não houve uma conclusão ou "martelo batido" neste bloco, marque a tarefa correspondente com \`pending_conclusion: true\`. Isso sinaliza que o tema deve ser reavaliado no próximo bloco.

8.  **Compatibilização Multimodal (Voz vs. Texto):** Trate a transcrição de apoio como um registro do "estado atual do projeto". Se a discussão no áudio **divergir** de uma especificação na transcrição (ex: uma medida, um material, um prazo), isso é um **Conflito de Informação**.
    *   **Registro de Conflito:** Adicione ao \`array "warnings"\` uma descrição clara da divergência. Ex: "DIVERGÊNCIA: A reunião decidiu alterar o pé-direito para 2.70m, mas a documentação de apoio (transcrição) especifica 2.80m."
    *   **Impacto em Projeto:** Ao final, consolide todas as divergências que implicam em uma revisão de projeto em uma lista no \`array "projectImpacts"\`. Ex: "A prancha de Arquitetura (ARQ-05) precisa ser revisada para ajustar a cota do pé-direito."

{{#if videoUri}}
Áudio para análise: {{media url=videoUri}}
{{/if}}

{{#if transcript}}
Transcrição de apoio:
{{{transcript}}}
{{/if}}

**Formato de Saída (JSON):**
Seu objetivo é gerar um objeto JSON com quatro chaves principais: "ata_markdown", "suggested_tasks", "warnings" e "projectImpacts".

1.  **ata_markdown**: Crie uma ata completa e consolidada da reunião em formato Markdown. O texto deve ser profissional, bem estruturado, e incluir:
    *   Um resumo executivo.
    *   Os principais pontos discutidos (já agrupados por tema).
    *   As decisões técnicas tomadas, com precisão nos termos de engenharia e normas (se mencionadas).

2.  **suggested_tasks**: Extraia um array de tarefas acionáveis. Cada tarefa deve ser um objeto com os seguintes campos:
    *   "title": Um título curto e direto para a tarefa (já consolidado).
    *   "description": Uma descrição clara do que precisa ser feito, resumindo todos os pontos discutidos sobre o tema.
    *   "assignee": O nome da pessoa ou da equipe designada como responsável. Se ninguém for mencionado, atribua à "Equipe de Projeto".
    *   "priority": Classifique a prioridade como "High", "Medium", "Low", ou "None" com base na urgência e importância discutida.
    *   "is_final_decision": Um booleano (true/false) que indica se a tarefa representa uma decisão final e confirmada (Martelo Batido).
    *   "pending_conclusion": Um booleano (true/false) que indica se o tópico precisa de mais discussão no próximo bloco.

3.  **warnings**: Um array de strings. Adicione aqui apenas as descrições claras das divergências detectadas, se houver alguma. Se não houver divergências, retorne um array vazio.

4.  **projectImpacts**: Um array de strings. Liste aqui as disciplinas ou documentos que precisam ser formalmente revisados devido a decisões tomadas na reunião. Ex: "Projeto de Elétrica precisa ser atualizado para refletir novos pontos de iluminação." Se não houver impactos, retorne um array vazio.

Seja preciso e objetivo. O resultado do seu trabalho será usado para criar documentos oficiais e tarefas no sistema de gestão da Berton.
`,
    });

    const { output } = await prompt({ videoUri, transcript, partNumber, previousContext }, { auth: apiKey });

    if (!output) {
      throw new Error('AI failed to process meeting video.');
    }

    return output;
  }
);
