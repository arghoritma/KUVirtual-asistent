'use server';

/**
 * @fileOverview A question answering AI agent that uses a provided context.
 *
 * - answerQuestionsFromContext - A function that handles the question answering process.
 * - AnswerQuestionsFromContextInput - The input type for the answerQuestionsFromContext function.
 * - AnswerQuestionsFromContextOutput - The return type for the answerQuestionsFromContext function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerQuestionsFromContextInputSchema = z.object({
  context: z.string().describe('The context to answer questions from.'),
  question: z.string().describe('The question to answer.'),
});
export type AnswerQuestionsFromContextInput = z.infer<
  typeof AnswerQuestionsFromContextInputSchema
>;

const AnswerQuestionsFromContextOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});
export type AnswerQuestionsFromContextOutput = z.infer<
  typeof AnswerQuestionsFromContextOutputSchema
>;

export async function answerQuestionsFromContext(
  input: AnswerQuestionsFromContextInput
): Promise<AnswerQuestionsFromContextOutput> {
  return answerQuestionsFromContextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerQuestionsFromContextPrompt',
  input: {schema: AnswerQuestionsFromContextInputSchema},
  output: {schema: AnswerQuestionsFromContextOutputSchema},
  prompt: `You are a virtual assistant for Khoiru Ummah school.
Use the following context to answer the question. If the answer is not in the context, say that you don't know.\n
Context: {{{context}}}\n
Question: {{{question}}}`,
});

const answerQuestionsFromContextFlow = ai.defineFlow(
  {
    name: 'answerQuestionsFromContextFlow',
    inputSchema: AnswerQuestionsFromContextInputSchema,
    outputSchema: AnswerQuestionsFromContextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
