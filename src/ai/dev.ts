import { config } from 'dotenv';
config();

import '@/ai/flows/answer-questions-from-context.ts';
import '@/ai/flows/generate-initial-context.ts';
import '@/ai/flows/simulate-teacher-consultation.ts';
import '@/ai/flows/answer-questions-based-on-context.ts';