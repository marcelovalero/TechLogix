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
