'use server';
/**
 * @fileOverview An AI agent that generates emotional analogies for monetary amounts.
 *
 * - generateEmotionalAnalogy - A function that takes a monetary amount and returns emotionally resonant analogies.
 * - GenerateEmotionalAnalogyInput - The input type for the generateEmotionalAnalogy function.
 * - GenerateEmotionalAnalogyOutput - The return type for the generateEmotionalAnalogy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEmotionalAnalogyInputSchema = z.object({
  amount: z
    .number()
    .describe('The monetary amount to generate analogies for.'),
});
export type GenerateEmotionalAnalogyInput = z.infer<
  typeof GenerateEmotionalAnalogyInputSchema
>;

const GenerateEmotionalAnalogyOutputSchema = z.object({
  analogies: z
    .array(z.string())
    .describe('An array of emotional analogies for the given amount.'),
});
export type GenerateEmotionalAnalogyOutput = z.infer<
  typeof GenerateEmotionalAnalogyOutputSchema
>;

export async function generateEmotionalAnalogy(
  input: GenerateEmotionalAnalogyInput
): Promise<GenerateEmotionalAnalogyOutput> {
  return generateEmotionalAnalogyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateEmotionalAnalogyPrompt',
  input: {schema: GenerateEmotionalAnalogyInputSchema},
  output: {schema: GenerateEmotionalAnalogyOutputSchema},
  prompt: `You are an AI assistant that generates emotionally resonant analogies for a given monetary amount in Nigerian Naira (₦). Your goal is to help users understand the value and emotional impact of the money by comparing it to everyday expenses.

Generate a list of analogies that are very personal and emotional, hitting relatable emotional standpoints such as school fees, hospital bills, and feeding a family. Be creative and try to evoke empathy.

Amount: ₦{{{amount}}}

Analogies:`,
});

const generateEmotionalAnalogyFlow = ai.defineFlow(
  {
    name: 'generateEmotionalAnalogyFlow',
    inputSchema: GenerateEmotionalAnalogyInputSchema,
    outputSchema: GenerateEmotionalAnalogyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
