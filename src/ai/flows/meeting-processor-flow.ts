'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { MeetingProcessingResult, PerformanceClimateAnalysis } from '@/lib/types';
import { aiUsageService } from '@/services/aiUsageService';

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
    
    // Kill Switch Check
    await aiUsageService.checkLimit();
    const startTime = Date.now();
    const model = 'googleai/gemini-1.5-pro';

    const prompt = ai.definePrompt({
      name: 'meetingProcessorPrompt',
      input: { schema: MeetingProcessorInputSchema },
      output: {
          schema: MeetingProcessorOutputSchema,
      },
      config: {
          temperature: 0.2,
      },
      prompt: `### PERSONA E MISSÃO
Atue como Coordenador de Projetos da Berton Engenharia e Consultor Estratégico. 
Sua missão é dupla:
1. **REGISTRO LITERAL (Tabela):** Scanner total. Cada cota, shaft, viga ou decisão de elétrica deve ser um item individual. Proibido resumir ou interpretar nesta seção.
2. **CONSULTORIA ESTRATÉGICA:** Após a ata, você deve avaliar o que foi discutido sob a ótica de riscos, pontos cegos e oportunidades de melhoria.

### REGRAS DA TABELA (RIGOR TÉCNICO)
- Cada validação ("ok", "validado" ou "conforme projeto") gera um item com DATA CONCLUS.
- Itens separados por local: Torre 1 ≠ Torre 2 ≠ Térreo.
- Símbolo 🔴 para pendências, perguntas sem resposta ou promessas de retorno.

| ITEM | Nº ATA | DATA | DISCIPLINA | ASSUNTO | RESPONSÁVEL | DATA PREVIST | DATA CONCLUS | STATUS | COMENTÁRIOS |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| (vazio) | (vazio) | DD/MM/AA | SIGLA | [🔴 se pendente] [LOCAL] + Descrição técnica + Conforme dito por: [Nome] | [Resp] | [Data] | [Data/Branco] | (vazio) | (vazio) |

--- [INTERNAL_STRATEGIC_ANALYSIS_BLOCK] ---

### 🛡️ SEÇÃO ESTRATÉGICA (USO EXCLUSIVO INTERNO - NÃO ENVIAR AO CLIENTE)
Após a tabela e o encerramento padrão, gere esta análise crítica para a Coordenação:

1. **ANÁLISE DE RISCO:** Com base no que foi discutido, quais são os 3 maiores riscos técnicos ou de prazo que identificou?
2. **OPORTUNIDADES DE MELHORIA:** Existe uma forma mais eficiente, barata ou esteticamente melhor de resolver o que foi decidido?
3. **CONTRAPONTO CONSTRUTIVO:** Existe alguma decisão tomada que parece tecnicamente questionável ou que pode gerar conflito com outras disciplinas?
4. **PONTOS CEGOS:** O que deixou de ser discutido nesta reunião que deveria ter sido abordado para este local/fase?

### INSTRUÇÃO DE FLUXO
Se a transcrição for interrompida, escreva "CONTINUA NA PRÓXIMA RESPOSTA" e aguarde o comando.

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

    const latency = Date.now() - startTime;
    await aiUsageService.logUsage({ model, latency, userId: 'TM02' }); // Mocking user id

    if (!output) {
      throw new Error('AI failed to process meeting video.');
    }

    return output;
  }
);
