import { config } from 'dotenv';
config();

import '@/ai/flows/berta-chat.ts';
import '@/ai/flows/generate-email-flow.ts';
import '@/ai/flows/transcribe-meeting-flow.ts';
