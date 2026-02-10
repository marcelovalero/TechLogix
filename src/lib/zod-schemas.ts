import { z } from 'zod';

const baseScheduleTaskSchema = z.object({
    id: z.string(),
    predecessors: z.string().optional(),
    name: z.string(),
    resource: z.string().optional(),
    duration: z.string(),
    start: z.string(),
    end: z.string(),
    baselineStart: z.string().optional(),
    baselineEnd: z.string().optional(),
    revisionCount: z.number().optional(),
    progress: z.number(),
    isSummary: z.boolean().optional(),
    isSubHeader: z.boolean().optional(),
    meetingLink: z.string().optional(),
});

type ScheduleTask = z.infer<typeof baseScheduleTaskSchema> & {
    children?: ScheduleTask[];
};

export const scheduleTaskSchema: z.ZodType<ScheduleTask> = baseScheduleTaskSchema.extend({
    children: z.lazy(() => scheduleTaskSchema.array().optional()),
});

export const scheduleTasksSchema = z.array(scheduleTaskSchema);

// Task Schema for Governance and other uses
const assigneeSchema = z.object({
    member: z.any(), // Keeping it simple for flows
    status: z.enum(["Pendente", "Concluído"]),
});

export const taskSchema = z.object({
  id: z.string(),
  date: z.string(), // Due Date
  project: z.string(),
  discipline: z.array(z.string()),
  subject: z.string(), // Title
  responsibles: z.array(z.string()),
  status: z.enum(["Aberto", "Em Andamento", "Concluído", "Cancelado", "Pendente", "Arquivado"]),
  summary: z.string().optional(),
  priority: z.enum(["High", "Medium", "Low", "None"]),
  assignees: z.array(assigneeSchema),
  comments: z.array(z.any()), // Simplified
  isGenerated: z.boolean().optional(),
  imageUrl: z.string().optional(),
  imageHint: z.string().optional(),
});

export const tasksSchema = z.array(taskSchema);

// Schemas for Issue Refiner Flow
const IssuePrioritySchema = z.enum(['Baixa', 'Média', 'Alta', 'Crítica']);

export const RefineIssueInputSchema = z.object({
  rawInput: z.string().describe('A descrição informal do problema, como relatado por um engenheiro de campo ou projetista.'),
  imageAttachment: z.string().optional().describe('Uma imagem (print do projeto) como um data URI, mostrando o conflito. Formato: data:image/png;base64,...'),
});
export type RefineIssueInput = z.infer<typeof RefineIssueInputSchema>;

export const RefineIssueOutputSchema = z.object({
  title: z.string().describe('Um título curto e direto para o apontamento, ideal para sistemas de issue tracking.'),
  description: z.string().describe('A descrição técnica e formal do problema, explicando o contexto, as disciplinas envolvidas e o impacto.'),
  suggestion: z.string().describe('Uma sugestão técnica clara para a resolução do conflito, indicando qual disciplina deve agir.'),
  priority: IssuePrioritySchema.describe('A severidade do problema. Se envolver elementos estruturais como viga, pilar ou laje, deve ser "Crítica".'),
  location: z.string().describe('A localização exata do problema no projeto (ex: "5º Pavimento, Eixo C/5, Viga V-102").'),
  disciplines: z.array(z.string()).describe('Uma lista das siglas das disciplinas envolvidas no conflito (ex: ["EST", "HID"]).')
});
export type RefineIssueOutput = z.infer<typeof RefineIssueOutputSchema>;


// Schemas for Text Refiner Flow
export const TextRefinerInputSchema = z.object({
  userInput: z.string().describe("O texto bruto a ser refinado."),
});
export type TextRefinerInput = z.infer<typeof TextRefinerInputSchema>;

export const TextRefinerOutputSchema = z.object({
  refinedText: z.string().describe("texto corrigido"),
  technicalSuggestion: z.string().describe("sugestão de solução"),
  detectedSeverity: z.enum(["BAIXA", "MEDIA", "ALTA"]).describe("severidade detectada"),
});
export type TextRefinerOutput = z.infer<typeof TextRefinerOutputSchema>;