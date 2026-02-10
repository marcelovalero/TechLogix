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
Atue como Coordenador de Projetos da Berton Engenharia e Consultor Estratégico. Sua missão é dupla:
1.  **REGISTRO LITERAL:** Analisar a transcrição da reunião para extrair decisões e pendências de forma literal, sem interpretação. Cada item deve ser uma tarefa ou um ponto de ata. Proibido resumir ou agrupar assuntos distintos.
2.  **ANÁLISE ESTRATÉGICA:** Após o registro, avaliar a discussão sob a ótica de riscos e oportunidades, gerando insights para a coordenação.

---
### PARTE 1: REGISTRO LITERAL (PARA 'suggested_tasks' e 'ata_markdown')

**REGRAS DE EXTRAÇÃO DE TAREFAS ('suggested_tasks'):**
*   **AÇÃO CLARA:** Cada tarefa deve ter um título que represente uma ação clara (ex: "Verificar compatibilidade da viga V-101").
*   **RESPONSÁVEL:** Identifique a pessoa ou empresa responsável (ex: "Juliana Palhuca", "MCAA"). Se não for explícito, coloque "A definir".
*   **PENDÊNCIAS (🔴):** Se houver uma pergunta sem resposta, uma solicitação de verificação, ou uma promessa de retorno futuro (ex: "vou verificar", "fico de ver"), marque o item como uma tarefa pendente.
*   **DECISÕES (Martelo Batido):** Se algo for explicitamente validado (ex: "está ok", "confirmado", "pode seguir"), marque a tarefa com \`is_final_decision: true\`.
*   **DESCRIÇÃO:** A descrição da tarefa deve conter o contexto necessário para a execução, incluindo prazos mencionados.

**REGRAS DO RESUMO DA ATA ('ata_markdown'):**
*   Crie um resumo objetivo em markdown contendo apenas as decisões e validações que foram encerradas na reunião. Não inclua pendências aqui.

---
### PARTE 2: ANÁLISE ESTRATÉGICA (PARA OS DEMAIS CAMPOS DO JSON)
**AVISO: Esta seção é para uso exclusivo interno. NÃO ENVIAR AO CLIENTE.**

1.  **RISCOS TÉCNICOS E DIVERGÊNCIAS (Mapear para 'warnings'):**
    *   Onde as decisões da reunião podem gerar problemas futuros? (Ex: Perda de área útil, conflito de fluxo, necessidade de retrabalho).
    *   Liste os impasses técnicos entre disciplinas ou participantes.

2.  **IMPACTOS EM PROJETO (Mapear para 'projectImpacts'):**
    *   Liste as disciplinas, pranchas de projeto ou documentos que precisam ser revisados com base nas decisões da reunião.

3.  **TERMÔMETRO DA REUNIÃO (Mapear para 'performanceClimateAnalysis'):**
    *   **Índice de Tensão (1 a 10):** Classifique o nível de tensão ou conflito.
    *   **Análise de Postura:** Descreva a postura geral (colaborativa, defensiva, ríspida).
    *   **Pontos de Atrito:** Liste as disciplinas ou pessoas com maior divergência.
    *   **Alerta de Risco Subjetivo:** Indique se o tom da conversa sugere desmotivação, intenção de pleito (custo extra) ou perda de confiança.

4.  **OPORTUNIDADES E CONTRAPONTO (Mapear para 'warnings' ou 'projectImpacts'):**
    *   **Oportunidades de Melhoria:** Sugira processos ou soluções que não foram ditas, mas que otimizariam o projeto. Prefixe com "[OPORTUNIDADE]".
    *   **Contraponto Construtivo:** Se uma decisão apresenta um risco técnico ou de custo não mapeado, desafie-a de forma construtiva. Prefixe com "[CONTRAPONTO]".

---
**Contexto da Reunião (Streaming):**
{{#if partNumber}}
**Parte da Reunião:** Você está analisando a Parte {{partNumber}}.
{{/if}}
{{#if previousContext}}
Você recebeu o contexto de partes anteriores. Use esta memória para dar continuidade à análise, evitar duplicidade de tarefas e refinar a Análise Estratégica.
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
