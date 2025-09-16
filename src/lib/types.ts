import type { AnalyzeUploadedFoodImageOutput } from "@/ai/flows/analyze-uploaded-food-image";

export type Meal = AnalyzeUploadedFoodImageOutput & {
  id: string;
  imageUrl: string;
};
