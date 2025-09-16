'use client';

import Image from 'next/image';
import type { Meal } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Beef, Droplets, Flame, Wheat, Check, Pencil } from 'lucide-react';

interface AnalysisDialogProps {
  analysis: Meal | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onConfirm: (meal: Meal) => void;
  onCorrect: () => void;
}

export default function AnalysisDialog({
  analysis,
  isOpen,
  onOpenChange,
  onConfirm,
  onCorrect,
}: AnalysisDialogProps) {
  if (!analysis) return null;

  const confidenceColor =
    analysis.confidence > 0.8
      ? 'bg-green-500'
      : analysis.confidence > 0.6
      ? 'bg-yellow-500'
      : 'bg-red-500';

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Is this correct?</DialogTitle>
          <DialogDescription>
            Here&apos;s our analysis of your meal. You can confirm it or correct the ingredients for a more accurate result.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="relative aspect-square w-full overflow-hidden rounded-lg">
            <Image
              src={analysis.imageUrl}
              alt="Analyzed meal"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col space-y-4">
            <div>
              <h3 className="font-semibold text-lg">Estimated Nutrition</h3>
              <div className="mt-2 grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 rounded-lg bg-muted p-3">
                  <Flame className="h-5 w-5 text-destructive" />
                  <div>
                    <div className="text-sm text-muted-foreground">Calories</div>
                    <div className="font-bold">{Math.round(analysis.calories)} kcal</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-muted p-3">
                  <Beef className="h-5 w-5 text-sky-500" />
                  <div>
                    <div className="text-sm text-muted-foreground">Protein</div>
                    <div className="font-bold">{Math.round(analysis.protein)}g</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-muted p-3">
                  <Wheat className="h-5 w-5 text-amber-500" />
                  <div>
                    <div className="text-sm text-muted-foreground">Carbs</div>
                    <div className="font-bold">{Math.round(analysis.carbs)}g</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-muted p-3">
                  <Droplets className="h-5 w-5 text-lime-500" />
                  <div>
                    <div className="text-sm text-muted-foreground">Fats</div>
                    <div className="font-bold">{Math.round(analysis.fats)}g</div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Identified Ingredients</h3>
              <p className="mt-1 text-sm text-muted-foreground">{analysis.ingredients}</p>
            </div>
             <div>
              <h3 className="font-semibold text-lg">Confidence Score</h3>
              <Badge className={confidenceColor}>{Math.round(analysis.confidence * 100)}%</Badge>
            </div>
          </div>
        </div>
        <DialogFooter className="mt-4">
          <Button variant="outline" onClick={onCorrect}>
            <Pencil /> Correct Analysis
          </Button>
          <Button onClick={() => onConfirm(analysis)}>
            <Check /> Confirm & Add
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
