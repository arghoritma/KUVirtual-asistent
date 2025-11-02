
'use server';

import {
  answerQuestion,
  type AnswerQuestionInput,
} from '@/ai/flows/answer-question';
import { z } from 'zod';

const SendMessageSchema = z.object({
  question: z.string().min(1),
  context: z.string(),
});

export async function sendMessage(
  data: z.infer<typeof SendMessageSchema>
) {
  const validation = SendMessageSchema.safeParse(data);
  if (!validation.success) {
    return { success: false, error: 'Invalid input.' };
  }

  const { question, context } = validation.data;

  try {
    const input: AnswerQuestionInput = { schoolContext: context, question };
    const result = await answerQuestion(input);
    const answer = result.answer;
    return { success: true, answer };
  } catch (error) {
    console.error(`Error in sendMessage:`, error);
    return { success: false, error: 'The assistant could not respond. Please try again.' };
  }
}
