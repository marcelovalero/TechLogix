'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/berta-chat.ts';
import '@/ai/flows/generate-minutes-from-audio-flow.ts';
