import { z } from 'zod';

const baseScheduleTaskSchema = z.object({
    id: z.number(),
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
