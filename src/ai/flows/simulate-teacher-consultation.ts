'use server';

/**
 * @fileOverview Simulates a consultation with a teacher, answering student questions within the bounds of its contextual awareness.
 *
 * - simulateTeacherConsultation - A function that simulates a teacher consultation.
 * - SimulateTeacherConsultationInput - The input type for the simulateTeacherConsultation function.
 * - SimulateTeacherConsultationOutput - The return type for the simulateTeacherConsultation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimulateTeacherConsultationInputSchema = z.object({
  question: z.string().describe('The student\'s question for the teacher.'),
  schoolContext: z.string().describe('The context of the school (policies, FAQs, etc.)'),
});
export type SimulateTeacherConsultationInput = z.infer<typeof SimulateTeacherConsultationInputSchema>;

const SimulateTeacherConsultationOutputSchema = z.object({
  answer: z.string().describe('The teacher\'s answer to the student\'s question.'),
});
export type SimulateTeacherConsultationOutput = z.infer<typeof SimulateTeacherConsultationOutputSchema>;

export async function simulateTeacherConsultation(
  input: SimulateTeacherConsultationInput
): Promise<SimulateTeacherConsultationOutput> {
  return simulateTeacherConsultationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'simulateTeacherConsultationPrompt',
  input: {schema: SimulateTeacherConsultationInputSchema},
  output: {schema: SimulateTeacherConsultationOutputSchema},
  prompt: `You are a teacher at Khoiru Ummah school in Indonesia. Answer the following question as if you were a teacher consulting with a student. Base your answer primarily on the school context provided. If the question cannot be answered using the school context, answer it as a helpful teacher would. Be concise.

School Context: {{{schoolContext}}}

Question: {{{question}}}`,
});

const simulateTeacherConsultationFlow = ai.defineFlow(
  {
    name: 'simulateTeacherConsultationFlow',
    inputSchema: SimulateTeacherConsultationInputSchema,
    outputSchema: SimulateTeacherConsultationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
