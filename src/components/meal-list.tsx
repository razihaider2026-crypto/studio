'use client';

import Image from 'next/image';
import type { Meal } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Beef, Droplets, Flame, Wheat } from 'lucide-react';

interface MealListProps {
  meals: Meal[];
}

export default function MealList({ meals }: MealListProps) {
  const emptyStateImage = PlaceHolderImages.find(p => p.id === 'empty-plate');

  if (meals.length === 0) {
    return (
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight mb-4">Your Daily Journal</h2>
        <Card className="overflow-hidden">
            <CardContent className="p-0">
                <div className="relative aspect-[3/2] w-full">
                    {emptyStateImage && (
                        <Image
                            src={emptyStateImage.imageUrl}
                            alt={emptyStateImage.description}
                            fill
                            className="object-cover"
                            data-ai-hint={emptyStateImage.imageHint}
                        />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-6">
                        <h3 className="text-2xl font-bold text-white">No meals logged yet</h3>
                        <p className="text-base text-white/80">Upload an image of your food to start tracking!</p>
                    </div>
                </div>
            </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h2 className="font-headline text-3xl font-bold tracking-tight">Your Daily Journal</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {meals.map((meal) => (
          <Card key={meal.id} className="flex flex-col overflow-hidden">
            <CardHeader className="p-0">
              <div className="relative aspect-video w-full">
                <Image
                  src={meal.imageUrl}
                  alt={meal.ingredients}
                  fill
                  className="object-cover"
                />
              </div>
            </CardHeader>
            <CardContent className="flex-grow p-4">
              <CardTitle className="mb-2 text-lg capitalize">{meal.ingredients.split(',')[0]}</CardTitle>
              <p className="text-sm text-muted-foreground line-clamp-2">{meal.ingredients}</p>
            </CardContent>
            <CardFooter className="grid grid-cols-2 gap-x-4 gap-y-2 bg-muted/50 p-4 text-sm">
                <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-destructive"/>
                    <span>{Math.round(meal.calories)} kcal</span>
                </div>
                <div className="flex items-center gap-2">
                    <Beef className="w-4 h-4 text-sky-500"/>
                    <span>{Math.round(meal.protein)}g protein</span>
                </div>
                <div className="flex items-center gap-2">
                    <Wheat className="w-4 h-4 text-amber-500"/>
                    <span>{Math.round(meal.carbs)}g carbs</span>
                </div>
                <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-lime-500"/>
                    <span>{Math.round(meal.fats)}g fat</span>
                </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
