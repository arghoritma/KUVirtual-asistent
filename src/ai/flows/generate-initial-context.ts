'use server';

/**
 * @fileOverview Generates initial context for the AI chatbot from uploaded TXT files.
 * 
 * - generateInitialContext - A function that takes TXT file content and prepares it for the chatbot.
 * - GenerateInitialContextInput - The input type for the generateInitialContext function.
 * - GenerateInitialContextOutput - The return type for the generateInitialContext function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInitialContextInputSchema = z.object({
  schoolContext: z
    .string()
    .describe('The school context as a string, typically loaded from a TXT file.'),
});
export type GenerateInitialContextInput = z.infer<typeof GenerateInitialContextInputSchema>;

const GenerateInitialContextOutputSchema = z.object({
  processedContext: z
    .string()
    .describe('The processed school context ready for the chatbot to use.'),
});
export type GenerateInitialContextOutput = z.infer<typeof GenerateInitialContextOutputSchema>;

export async function generateInitialContext(
  input: GenerateInitialContextInput
): Promise<GenerateInitialContextOutput> {
  return generateInitialContextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInitialContextPrompt',
  input: {schema: GenerateInitialContextInputSchema},
  output: {schema: GenerateInitialContextOutputSchema},
  prompt: `You are an expert at preparing context for an AI chatbot.

  You will receive the school context as a string. Your task is to process this context and make it ready for the chatbot to use.

  Ensure that the processed context is concise, well-formatted, and easy to understand.

  Here is the school context:
  {{schoolContext}}`,
});

const generateInitialContextFlow = ai.defineFlow(
  {
    name: 'generateInitialContextFlow',
    inputSchema: GenerateInitialContextInputSchema,
    outputSchema: GenerateInitialContextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
