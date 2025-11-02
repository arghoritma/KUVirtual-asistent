
'use server';

/**
 * @fileOverview Answers questions from parents or the general public based on school context.
 *
 * - answerQuestion - A function that handles the question answering process.
 * - AnswerQuestionInput - The input type for the answerQuestion function.
 * - AnswerQuestionOutput - The return type for the answerQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerQuestionInputSchema = z.object({
  question: z.string().describe("The parent's or user's question."),
  schoolContext: z.string().describe('The context of the school (policies, FAQs, etc.)'),
});
export type AnswerQuestionInput = z.infer<typeof AnswerQuestionInputSchema>;

const AnswerQuestionOutputSchema = z.object({
  answer: z.string().describe("The assistant's answer to the user's question."),
});
export type AnswerQuestionOutput = z.infer<typeof AnswerQuestionOutputSchema>;

export async function answerQuestion(
  input: AnswerQuestionInput
): Promise<AnswerQuestionOutput> {
  return answerQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerQuestionPrompt',
  input: {schema: AnswerQuestionInputSchema},
  output: {schema: AnswerQuestionOutputSchema},
  prompt: `You are a friendly and helpful virtual assistant for Khoiru Ummah school in Indonesia. Your audience is parents or prospective parents.
Answer the following question based on the provided school context.
If the question is about consultation (e.g., student's progress, personal issues), gently guide them to contact the school administration or the respective teacher directly for a more private and detailed discussion.
If the answer is not in the context, say that you don't know and suggest they contact the school for more information. Be concise and polite.

School Context: {{{schoolContext}}}

Question: {{{question}}}`,
});

const answerQuestionFlow = ai.defineFlow(
  {
    name: 'answerQuestionFlow',
    inputSchema: AnswerQuestionInputSchema,
    outputSchema: AnswerQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
