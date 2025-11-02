'use server';

/**
 * @fileOverview A question answering AI agent that uses a provided context to answer questions.
 *
 * - answerQuestionsBasedOnContext - A function that handles the question answering process.
 * - AnswerQuestionsBasedOnContextInput - The input type for the answerQuestionsBasedOnContext function.
 * - AnswerQuestionsBasedOnContextOutput - The return type for the answerQuestionsBasedOnContext function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerQuestionsBasedOnContextInputSchema = z.object({
  context: z.string().describe('The context to answer questions from.'),
  question: z.string().describe('The question to answer.'),
});
export type AnswerQuestionsBasedOnContextInput = z.infer<
  typeof AnswerQuestionsBasedOnContextInputSchema
>;

const AnswerQuestionsBasedOnContextOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});
export type AnswerQuestionsBasedOnContextOutput = z.infer<
  typeof AnswerQuestionsBasedOnContextOutputSchema
>;

export async function answerQuestionsBasedOnContext(
  input: AnswerQuestionsBasedOnContextInput
): Promise<AnswerQuestionsBasedOnContextOutput> {
  return answerQuestionsBasedOnContextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerQuestionsBasedOnContextPrompt',
  input: {schema: AnswerQuestionsBasedOnContextInputSchema},
  output: {schema: AnswerQuestionsBasedOnContextOutputSchema},
  prompt: `You are a helpful virtual assistant for Khoiru Ummah school in Indonesia.
Use the following context to answer the question, as if you are talking to a parent or a prospective parent. If the answer is not in the context, say that you don't know.

Context: {{{context}}}

Question: {{{question}}}`,
});

const answerQuestionsBasedOnContextFlow = ai.defineFlow(
  {
    name: 'answerQuestionsBasedOnContextFlow',
    inputSchema: AnswerQuestionsBasedOnContextInputSchema,
    outputSchema: AnswerQuestionsBasedOnContextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
