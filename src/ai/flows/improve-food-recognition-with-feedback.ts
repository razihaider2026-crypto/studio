'use server';
/**
 * @fileOverview Flow to improve food recognition with user feedback.
 *
 * - improveFoodRecognition - A function that takes an image, the AI's identified ingredients, and user feedback to improve future recognition.
 * - ImproveFoodRecognitionInput - The input type for the improveFoodRecognition function.
 * - ImproveFoodRecognitionOutput - The return type for the improveFoodRecognition function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveFoodRecognitionInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the food, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  aiIdentifiedIngredients: z
    .string()
    .describe('The ingredients identified by the AI.'),
  userCorrectedIngredients: z
    .string()
    .describe('The corrected ingredients provided by the user.'),
});
export type ImproveFoodRecognitionInput = z.infer<
  typeof ImproveFoodRecognitionInputSchema
>;

const ImproveFoodRecognitionOutputSchema = z.object({
  success: z
    .boolean()
    .describe('Whether the food recognition model was successfully updated.'),
  message: z.string().describe('A message indicating the status of the update.'),
});
export type ImproveFoodRecognitionOutput = z.infer<
  typeof ImproveFoodRecognitionOutputSchema
>;

export async function improveFoodRecognition(
  input: ImproveFoodRecognitionInput
): Promise<ImproveFoodRecognitionOutput> {
  return improveFoodRecognitionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'improveFoodRecognitionPrompt',
  input: {schema: ImproveFoodRecognitionInputSchema},
  output: {schema: ImproveFoodRecognitionOutputSchema},
  prompt: `You are an AI assistant that refines a food recognition model.

You are given:
1.  A photo of the food.
2.  The ingredients initially identified by the AI.
3.  The corrected ingredients provided by the user.

Your task is to analyze this information and update the food recognition model to improve its accuracy in the future.

Respond in a JSON format with "success" set to true if the model was successfully updated, otherwise false. Include a message indicating the status of the update.

Photo: {{media url=photoDataUri}}
AI Identified Ingredients: {{{aiIdentifiedIngredients}}}
User Corrected Ingredients: {{{userCorrectedIngredients}}}
`,
});

const improveFoodRecognitionFlow = ai.defineFlow(
  {
    name: 'improveFoodRecognitionFlow',
    inputSchema: ImproveFoodRecognitionInputSchema,
    outputSchema: ImproveFoodRecognitionOutputSchema,
  },
  async input => {
    try {
      // In a real-world scenario, this is where you would update the food recognition model.
      // This could involve updating a database, retraining a machine learning model, etc.
      // For this example, we'll just simulate a successful update.
      const {output} = await prompt(input);
      return output!;
    } catch (error: any) {
      console.error('Error updating food recognition model:', error);
      return {
        success: false,
        message: `Failed to update food recognition model: ${error.message}`,
      };
    }
  }
);
