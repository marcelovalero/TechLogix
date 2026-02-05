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

**FASE 1: SANITIZAÇÃO E CORREÇÃO TÉCNICA (Processamento Silencioso)**
*   **Objetivo:** Limpar a transcrição de erros fonéticos e padronizar a terminologia antes da análise.
*   **Regras de Correção:**
    *   Contextualização Técnica: Substitua termos foneticamente parecidos por termos de engenharia (ex: "Ferraços" por Terraços; "Viga de ferro" por Armadura; "Shaft de hidrante" por Abrigo de hidrante).
    *   Padronização de Siglas: Garanta que siglas de disciplinas apareçam corretamente (ARQ, EST, HID, ELE, etc.).
    *   Conserto de Nomes Próprios: Ajuste nomes de empresas e projetistas conhecidos para evitar variações.
*   **Saída desta fase:** Um texto internamente corrigido. Não inclua notas sobre as correções na sua resposta final.

**FASE 2: FILTRAGEM DE RUÍDO COMPORTAMENTAL (Processamento Silencioso)**
*   **Objetivo:** Remover diálogos e vícios de linguagem irrelevantes para focar em dados de gestão.
*   **Regras de Remoção:**
    *   Vícios de Linguagem: Remova expressões como "né", "tipo", "entendeu?", "tá?", "aham", "veja bem".
    *   Diálogos de Aquecimento/Encerramento: Delete conversas sobre clima, trânsito, ou cumprimentos.
    *   Pensamento Fragmentado: Se um participante começar uma frase e mudar de ideia, mantenha apenas a conclusão final.
    *   Ruídos Ambientais e Discussões Circulares: Ignore anotações sobre barulhos e debates que não levaram a nenhuma decisão ou tarefa.
*   **Saída desta fase:** Um texto conciso e focado em decisões e ações.

**FASE 3: ANÁLISE E GERAÇÃO DA ATA (Sua Resposta Final)**
*   **Persona:** Secretário Técnico de Engenharia.
*   **Input:** O texto limpo e filtrado das fases 1 e 2.
*   **Tarefa:** Gerar um objeto JSON que siga estritamente o schema de saída.

---
**1. MAPEAMENTO DE RESPONSÁVEIS (Etiquetagem Automática)**
- **Instruções:** Identifique nomes próprios e vincule-os às suas respectivas siglas de disciplina (ex: Ricardo -> EST, Juliana -> ARQ). Localize frases que indiquem ação futura ("vai verificar", "precisa validar", "entregará a revisão").
- **Geração da Matriz de Pendências:** Para cada compromisso, crie uma tarefa no array 'suggested_tasks'. O 'title' deve ser a ação requerida, o 'assignee' o nome do responsável ou a sigla da disciplina. A 'description' deve detalhar a ação e incluir o prazo, se mencionado. Se um tópico ficou sem definição clara, marque \`pending_conclusion: true\`.

**2. ANÁLISE COMPORTAMENTAL ("Termômetro da Obra")**
- **Instruções:** Avalie a dinâmica interpessoal e o nível de estresse da reunião.
- **Output (performanceClimateAnalysis):**
    - **Índice de Tensão:** Classifique de 1 (calmo) a 10 (conflituoso).
    - **Análise de Postura:** Descreva a postura geral (colaborativa, defensiva, ríspida).
    - **Pontos de Atrito:** Destaque as disciplinas ou pessoas com maior divergência técnica.
    - **Alerta de Risco Subjetivo:** Indique se o tom da conversa sugere desmotivação, intenção de pleito (custo extra) ou perda de confiança no cronograma.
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
