'use server';
/**
 * @fileOverview This file defines a Genkit flow that allows users to augment the nutritional analysis of a food image
 * with additional information or clarifications to improve accuracy.
 *
 * - augmentAnalysisWithUserInput - An async function that takes user input and the initial analysis to refine the nutritional analysis.
 * - AugmentAnalysisWithUserInputInput - The input type for the augmentAnalysisWithUserInput function.
 * - AugmentAnalysisWithUserInputOutput - The return type for the augmentAnalysisWithUserInput function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AugmentAnalysisWithUserInputInputSchema = z.object({
  initialAnalysis: z.string().describe('The initial nutritional analysis generated from the food image.'),
  additionalDetails: z.string().describe('Any additional details or clarifications provided by the user about the food.'),
});
export type AugmentAnalysisWithUserInputInput = z.infer<typeof AugmentAnalysisWithUserInputInputSchema>;

const AugmentAnalysisWithUserInputOutputSchema = z.string().describe('The refined nutritional analysis incorporating user input.');
export type AugmentAnalysisWithUserInputOutput = z.infer<typeof AugmentAnalysisWithUserInputOutputSchema>;

export async function augmentAnalysisWithUserInput(input: AugmentAnalysisWithUserInputInput): Promise<AugmentAnalysisWithUserInputOutput> {
  return augmentAnalysisWithUserInputFlow(input);
}

const prompt = ai.definePrompt({
  name: 'augmentAnalysisWithUserInputPrompt',
  input: {schema: AugmentAnalysisWithUserInputInputSchema},
  output: {schema: AugmentAnalysisWithUserInputOutputSchema},
  prompt: `You are an AI assistant refining a nutritional analysis of a food item based on user input.

  The initial analysis is as follows:
  {{{initialAnalysis}}}

  The user has provided the following additional details:
  {{{additionalDetails}}}

  Based on this information, refine the initial nutritional analysis to be more accurate.
  Provide a complete and detailed nutritional analysis incorporating the new information.  If the additional details completely invalidate the initial analysis, start over.
  Be specific about ingredients, quantities, and estimated nutritional values (calories, protein, carbs, fats).
  Respond in a way suitable for display directly to the user.
`,
});

const augmentAnalysisWithUserInputFlow = ai.defineFlow(
  {
    name: 'augmentAnalysisWithUserInputFlow',
    inputSchema: AugmentAnalysisWithUserInputInputSchema,
    outputSchema: AugmentAnalysisWithUserInputOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
