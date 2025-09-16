'use server';

import { 
  analyzeUploadedFoodImage,
  AnalyzeUploadedFoodImageInput,
  AnalyzeUploadedFoodImageOutput
} from "@/ai/flows/analyze-uploaded-food-image";
import { 
  improveFoodRecognition,
  ImproveFoodRecognitionInput,
} from "@/ai/flows/improve-food-recognition-with-feedback";

export async function analyzeImageAction(
  input: AnalyzeUploadedFoodImageInput
): Promise<AnalyzeUploadedFoodImageOutput> {
  try {
    const analysis = await analyzeUploadedFoodImage(input);
    return analysis;
  } catch (error) {
    console.error("Error analyzing image:", error);
    throw new Error("Failed to analyze image. Please try again.");
  }
}

interface CorrectAnalysisActionInput {
  photoDataUri: string;
  aiIdentifiedIngredients: string;
  userCorrectedIngredients: string;
}

export async function correctAnalysisAction(
  input: CorrectAnalysisActionInput
): Promise<AnalyzeUploadedFoodImageOutput> {
  const { photoDataUri, aiIdentifiedIngredients, userCorrectedIngredients } = input;

  try {
    // Fire-and-forget the improvement flow
    improveFoodRecognition({
      photoDataUri,
      aiIdentifiedIngredients,
      userCorrectedIngredients,
    }).catch(console.error);

    // Re-analyze with the user's corrections as additional context
    const refinedAnalysis = await analyzeUploadedFoodImage({
      foodPhotoDataUri: photoDataUri,
      userDescription: `User has corrected the ingredients. Please analyze based on the following: ${userCorrectedIngredients}`,
    });
    
    return refinedAnalysis;
  } catch (error) {
    console.error("Error correcting analysis:", error);
    throw new Error("Failed to refine analysis. Please try again.");
  }
}
