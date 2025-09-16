'use client';

import { useState } from 'react';
import { useToast } from "@/hooks/use-toast";
import type { Meal } from '@/lib/types';
import { analyzeImageAction, correctAnalysisAction } from '@/lib/actions';

import Header from '@/components/header';
import DailySummary from '@/components/daily-summary';
import ImageUploader from '@/components/image-uploader';
import MealList from '@/components/meal-list';
import AnalysisDialog from '@/components/analysis-dialog';
import CorrectionDialog from '@/components/correction-dialog';

type AnalysisState = {
  loading: boolean;
  data: Meal | null;
  error: string | null;
  imageUri: string | null;
};

type DialogState = {
  analysis: boolean;
  correction: boolean;
};

export default function Dashboard() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const { toast } = useToast();

  const [analysisState, setAnalysisState] = useState<AnalysisState>({
    loading: false,
    data: null,
    error: null,
    imageUri: null,
  });

  const [dialogsOpen, setDialogsOpen] = useState<DialogState>({
    analysis: false,
    correction: false,
  });

  const handleImageSelect = (file: File) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      const imageUri = e.target?.result as string;
      if (!imageUri) {
        toast({
          variant: "destructive",
          title: "Error Reading File",
          description: "Could not read the selected image file.",
        });
        return;
      }
      
      setAnalysisState({ loading: true, data: null, error: null, imageUri });

      try {
        const result = await analyzeImageAction({ foodPhotoDataUri: imageUri });
        setAnalysisState({
          loading: false,
          data: { ...result, id: '', imageUrl: imageUri },
          error: null,
          imageUri: imageUri
        });
        setDialogsOpen({ analysis: true, correction: false });
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        setAnalysisState({ loading: false, data: null, error: errorMessage, imageUri: null });
        toast({
          variant: "destructive",
          title: "Analysis Failed",
          description: errorMessage,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleConfirmMeal = (meal: Meal) => {
    setMeals(prevMeals => [...prevMeals, { ...meal, id: new Date().toISOString() }]);
    setDialogsOpen({ analysis: false, correction: false });
    toast({
        title: "Meal Added!",
        description: "Your meal has been added to your daily journal.",
    })
  };

  const handleOpenCorrection = () => {
    setDialogsOpen({ analysis: false, correction: true });
  };
  
  const handleCorrectionSubmit = async (correctedIngredients: string) => {
    if (!analysisState.data || !analysisState.imageUri) return;

    try {
        const refinedAnalysis = await correctAnalysisAction({
            photoDataUri: analysisState.imageUri,
            aiIdentifiedIngredients: analysisState.data.ingredients,
            userCorrectedIngredients: correctedIngredients,
        });

        setAnalysisState(prevState => ({
            ...prevState,
            data: { ...refinedAnalysis, id: '', imageUrl: prevState.imageUri! },
        }));
        
        setDialogsOpen({ analysis: true, correction: false });
        toast({
            title: "Analysis Updated",
            description: "We've refined the analysis based on your feedback.",
        });

    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        toast({
          variant: "destructive",
          title: "Correction Failed",
          description: errorMessage,
        });
    }
  };


  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 p-4 md:p-8 space-y-8 container mx-auto">
        <DailySummary meals={meals} />
        <ImageUploader onImageSelect={handleImageSelect} loading={analysisState.loading} />
        <MealList meals={meals} />
      </main>

      <AnalysisDialog
        isOpen={dialogsOpen.analysis}
        onOpenChange={(isOpen) => setDialogsOpen(prev => ({ ...prev, analysis: isOpen }))}
        analysis={analysisState.data}
        onConfirm={handleConfirmMeal}
        onCorrect={handleOpenCorrection}
      />
      
      <CorrectionDialog
        isOpen={dialogsOpen.correction}
        onOpenChange={(isOpen) => setDialogsOpen(prev => ({ ...prev, correction: isOpen }))}
        analysis={analysisState.data}
        onSubmit={handleCorrectionSubmit}
      />
    </div>
  );
}
