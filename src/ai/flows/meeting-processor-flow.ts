'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { MeetingProcessingResult, PerformanceClimateAnalysis } from '@/lib/types';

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
  title: z.string().describe('O título claro e conciso da tarefa. Deve ser a ação requerida.'),
  description: z.string().describe('Uma descrição detalhada do que precisa ser feito, incluindo o prazo mencionado, se houver.'),
  assignee: z.string().describe('O nome do responsável ou da sigla da disciplina (ex: EST, ARQ).'),
  priority: z.enum(['High', 'Medium', 'Low', 'None']).describe('A prioridade da tarefa (High, Medium, Low, ou None).'),
  is_final_decision: z.boolean().optional().describe('Indica se esta tarefa/decisão foi confirmada com uma expressão de consenso final, como "então fica decidido que..." ou "aprovado".'),
  pending_conclusion: z.boolean().optional().describe('Marque como `true` se o tópico foi iniciado mas não concluído, indicando que deve ser reavaliado na próxima reunião.')
});

const PerformanceClimateAnalysisSchema = z.object({
  tensionIndex: z.number().min(1).max(10).describe("Índice de Tensão: Classifique de 1 (calmo) a 10 (conflituoso) o nível de tensão na reunião."),
  stanceAnalysis: z.string().describe("Análise de Postura: Descreva a postura geral (ex: colaborativa, defensiva, ríspida)."),
  frictionPoints: z.array(z.string()).describe("Pontos de Atrito: Liste as disciplinas ou pessoas que apresentaram maior divergência técnica entre si."),
  subjectiveRiskAlert: z.string().optional().describe("Alerta de Risco Subjetivo: Indique se o tom da conversa sugere desmotivação, intenção de pleito (custo extra) ou perda de confiança no cronograma."),
});

const MeetingProcessorOutputSchema = z.object({
  ata_markdown: z.string().describe('Um resumo objetivo de todas as Decisões Tomadas e pontos acordados/encerrados.'),
  suggested_tasks: z.array(SuggestedTaskSchema).describe('A Matriz de Pendências, onde cada item é uma tarefa acionável com responsável, ação e prazo.'),
  warnings: z.array(z.string()).optional().describe('Uma lista de alertas sobre divergências detectadas, se houver.'),
  projectImpacts: z.array(z.string()).optional().describe('Lista de disciplinas ou pranchas de projeto que precisam ser revisadas com base nas decisões da reunião.'),
  performanceClimateAnalysis: PerformanceClimateAnalysisSchema.optional().describe('O "Termômetro da Obra", com a análise de sentimento, tensão e riscos comportamentais.'),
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
  async (input) => {
    const prompt = ai.definePrompt({
      name: 'meetingProcessorPrompt',
      input: { schema: MeetingProcessorInputSchema },
      output: {
          schema: MeetingProcessorOutputSchema,
      },
      config: {
          temperature: 0.2,
      },
      prompt: `
Aja como um PMO (Project Management Office) de Engenharia e especialista em processamento de linguagem natural. Sua tarefa é converter uma transcrição bruta de uma reunião de obra em uma ata técnica estruturada e acionável, seguindo um pipeline interno de 3 fases.

**FASE 1: SANITIZAÇÃO E ORTOGRAFIA TÉCNICA (Processamento Silencioso)**
*   **Persona:** Revisor Técnico de Engenharia Civil e Arquitetura.
*   **Objetivo:** Corrigir erros fonéticos de transcrição e aplicar vocabulário técnico correto.
*   **Instruções de Correção:**
    *   **Correção Silenciosa:** Substitua termos foneticamente errados por termos técnicos (Ex: "ferraços" -> "terraços"; "chafte" -> "shaft"; "pé de rito" -> "pé-direito"; "viga de ferro" -> "armadura").
    *   **Dicionário Prioritário:** Utilize o contexto de obra para diferenciar termos (Ex: se o assunto é ELE, "quadro" é QDC; se é ARQ, "quadro" pode ser um elemento decorativo ou esquadria).
    *   **Siglas:** Padronize as disciplinas em letras maiúsculas: ARQ, EST, HID, ELE, EXA, AQS, IMP, VED.
*   **Saída desta fase:** Um texto internamente corrigido. Não inclua notas sobre as correções na sua resposta final.

**FASE 2: FILTRAGEM DE RUÍDO E RELEVÂNCIA (Processamento Silencioso)**
*   **Persona:** Auditor de Reuniões de Alta Performance (PMO).
*   **Objetivo:** Remover "lixo" verbal e manter apenas o conteúdo com valor de gestão.
*   **Diretrizes de Filtragem:**
    *   **Vícios de Linguagem:** Remova marcadores como "né", "tipo", "tá", "entendeu", "veja bem", "então assim".
    *   **Conversas Sociais:** Delete trechos sobre clima, futebol, café ou saudações iniciais/finais que não envolvam decisões de projeto.
    *   **Hesitações:** Se um participante mudar de ideia durante a fala, mantenha apenas a conclusão final. Ignore falsos começos de frase.
    *   **Ruídos de Fundo:** Delete descrições de barulhos externos (obras, telefones) anotados pelo transcritor.
*   **Saída desta fase:** Um texto conciso e focado em decisões e ações.

**FASE 3: LOGBOOK V2: ATAS, RESPONSÁVEIS E TERMÔMETRO (Sua Resposta Final)**
*   **Persona:** Secretário Técnico e Analista de Riscos de Engenharia.
*   **Input:** O texto limpo e filtrado das fases 1 e 2.
*   **Tarefa:** Gerar um objeto JSON que siga estritamente o schema de saída.
*   **Estrutura da Ata:**
    *   **Decisões Tomadas (\`ata_markdown\`):** Resumo objetivo de todos os pontos acordados e encerrados.
    *   **Matriz de Pendências (\`suggested_tasks\`):** Liste no formato de objeto com \`title\` (Ação), \`assignee\` (Nome/Sigla) e \`description\` (detalhes e prazo). Identifique o responsável pelo nome ou pela disciplina líder mencionada. Itens sem definição clara devem ser marcados com \`pending_conclusion: true\`.
    *   **Análise de Performance/Clima (\`performanceClimateAnalysis\`):** Incluir o "Termômetro da Obra" com:
        *   **Nível de Tensão (1 a 10).**
        *   **Postura (Colaborativa, Defensiva ou Ríspida).**
        *   **Risco Técnico: Destaque impasses que podem travar o cronograma.**
        *   **Alerta de Risco Subjetivo (desmotivação, risco de pleito, etc.).**
*   **Determinação Crítica:** Ignore qualquer erro ortográfico remanescente; foque no conteúdo. Não reporte "divergências de transcrição".

---
**Contexto da Reunião (Streaming):**
{{#if partNumber}}
**Parte da Reunião:** Você está analisando a Parte {{partNumber}}.
{{/if}}
{{#if previousContext}}
Você recebeu o contexto de partes anteriores. Use esta memória para dar continuidade à análise, evitar duplicidade de tarefas e refinar o "Termômetro da Obra".
*   **Resumo Anterior:** {{{previousContext.summary}}}
*   **Tarefas Já Criadas:** {{#each previousContext.tasks}} - {{this}} {{/each}}
{{/if}}

**Fonte da Análise:**
{{#if videoUri}}
Áudio para análise: {{media url=videoUri}}
{{/if}}
{{#if transcript}}
Transcrição de apoio:
{{{transcript}}}
{{/if}}
`,
    });

    const { output } = await prompt(input, { auth: input.apiKey });

    if (!output) {
      throw new Error('AI failed to process meeting video.');
    }

    return output;
  }
);
