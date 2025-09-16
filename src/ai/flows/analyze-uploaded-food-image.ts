'use server';

/**
 * @fileOverview Analyzes an uploaded food image to estimate its nutritional content.
 *
 * - analyzeUploadedFoodImage - A function that handles the food image analysis process.
 * - AnalyzeUploadedFoodImageInput - The input type for the analyzeUploadedFoodImage function.
 * - AnalyzeUploadedFoodImageOutput - The return type for the analyzeUploadedFoodImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeUploadedFoodImageInputSchema = z.object({
  foodPhotoDataUri: z
    .string()
    .describe(
      "A photo of a meal, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  userDescription: z
    .string()
    .optional()
    .describe('Optional user description of the food, ingredients, and preparation.'),
});
export type AnalyzeUploadedFoodImageInput = z.infer<
  typeof AnalyzeUploadedFoodImageInputSchema
>;

const AnalyzeUploadedFoodImageOutputSchema = z.object({
  calories: z.number().describe('Estimated calorie count of the meal.'),
  protein: z.number().describe('Estimated protein content in grams.'),
  carbs: z.number().describe('Estimated carbohydrate content in grams.'),
  fats: z.number().describe('Estimated fat content in grams.'),
  ingredients: z.string().describe('A list of the ingredients identified in the food image.'),
  confidence: z
    .number()
    .describe('The AI model confidence score from 0 to 1.'),
});

export type AnalyzeUploadedFoodImageOutput = z.infer<
  typeof AnalyzeUploadedFoodImageOutputSchema
>;

export async function analyzeUploadedFoodImage(
  input: AnalyzeUploadedFoodImageInput
): Promise<AnalyzeUploadedFoodImageOutput> {
  return analyzeUploadedFoodImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeUploadedFoodImagePrompt',
  input: {schema: AnalyzeUploadedFoodImageInputSchema},
  output: {schema: AnalyzeUploadedFoodImageOutputSchema},
  prompt: `You are an expert nutritionist analyzing a food image to estimate its nutritional content.

  Analyze the provided image and consider any user-provided description to estimate the following:
  - Calorie count
  - Protein content (in grams)
  - Carbohydrate content (in grams)
  - Fat content (in grams)
  - A list of ingredients

  Photo: {{media url=foodPhotoDataUri}}
  User Description: {{{userDescription}}}

  Ensure your estimates are as accurate as possible. Also add the ingredients you think are in the image.
  Finally, include a confidence score from 0 to 1 on how accurate your estimation is.
  You MUST respond with valid JSON that matches the schema: ${JSON.stringify(
    AnalyzeUploadedFoodImageOutputSchema.describe
  )}
  `,
});

const analyzeUploadedFoodImageFlow = ai.defineFlow(
  {
    name: 'analyzeUploadedFoodImageFlow',
    inputSchema: AnalyzeUploadedFoodImageInputSchema,
    outputSchema: AnalyzeUploadedFoodImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
