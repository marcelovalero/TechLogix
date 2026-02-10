'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/berta-chat.ts';
import '@/ai/flows/ai-curator-flow.ts';
import '@/ai/flows/meeting-processor-flow.ts';
import '@/ai/flows/engineering-extractor-flow.ts';
import '@/ai/flows/project-compatibility-flow.ts';
import '@/ai/flows/schedule-auditor-flow.ts';
import '@/ai/flows/governance-analyst-flow.ts';
import '@/ai/flows/schedule-optimizer-flow.ts';
import '@/ai/flows/issue-refiner-flow.ts';
import '@/ai/flows/text-refiner-flow.ts';
import '@/ai/flows/schedule-parser-flow.ts';
