
'use server';

import {
  generateInitialContext,
  type GenerateInitialContextInput,
} from '@/ai/flows/generate-initial-context';
import {
  answerQuestionsBasedOnContext,
  type AnswerQuestionsBasedOnContextInput,
} from '@/ai/flows/answer-questions-based-on-context';
import {
  simulateTeacherConsultation,
  type SimulateTeacherConsultationInput,
} from '@/ai/flows/simulate-teacher-consultation';
import { z } from 'zod';

export async function handleContextUpload(formData: FormData) {
  const file = formData.get('file');

  if (!file || !(file instanceof File) || file.type !== 'text/plain') {
    return { success: false, error: 'Please upload a valid .txt file.' };
  }

  try {
    const fileContent = await file.text();
    const input: GenerateInitialContextInput = { schoolContext: fileContent };
    const { processedContext } = await generateInitialContext(input);
    return { success: true, context: processedContext };
  } catch (error) {
    console.error('Error processing context:', error);
    return { success: false, error: 'Failed to process the context file.' };
  }
}

const SendMessageSchema = z.object({
  question: z.string().min(1),
  context: z.string(),
  mode: z.enum(['info', 'consultation']),
});

export async function sendMessage(
  data: z.infer<typeof SendMessageSchema>
) {
  const validation = SendMessageSchema.safeParse(data);
  if (!validation.success) {
    return { success: false, error: 'Invalid input.' };
  }

  const { question, context, mode } = validation.data;

  try {
    let answer: string;
    if (mode === 'info') {
      const input: AnswerQuestionsBasedOnContextInput = { context, question };
      const result = await answerQuestionsBasedOnContext(input);
      answer = result.answer;
    } else {
      const input: SimulateTeacherConsultationInput = { schoolContext: context, question };
      const result = await simulateTeacherConsultation(input);
      answer = result.answer;
    }
    return { success: true, answer };
  } catch (error) {
    console.error(`Error in ${mode} mode:`, error);
    return { success: false, error: 'The assistant could not respond. Please try again.' };
  }
}
