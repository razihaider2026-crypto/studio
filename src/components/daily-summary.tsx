'use client';

import type { Meal } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Flame, Beef, Wheat, Droplets } from 'lucide-react';

interface DailySummaryProps {
  meals: Meal[];
}

const GOALS = {
  calories: 2000,
  protein: 100,
  carbs: 250,
  fats: 65,
};

export default function DailySummary({ meals }: DailySummaryProps) {
  const totals = meals.reduce(
    (acc, meal) => {
      acc.calories += meal.calories;
      acc.protein += meal.protein;
      acc.carbs += meal.carbs;
      acc.fats += meal.fats;
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fats: 0 }
  );

  const summaryItems = [
    {
      title: 'Calories',
      value: totals.calories,
      goal: GOALS.calories,
      unit: 'kcal',
      icon: <Flame className="h-6 w-6 text-destructive" />,
      color: 'bg-destructive',
    },
    {
      title: 'Protein',
      value: totals.protein,
      goal: GOALS.protein,
      unit: 'g',
      icon: <Beef className="h-6 w-6 text-sky-500" />,
      color: 'bg-sky-500',
    },
    {
      title: 'Carbs',
      value: totals.carbs,
      goal: GOALS.carbs,
      unit: 'g',
      icon: <Wheat className="h-6 w-6 text-amber-500" />,
      color: 'bg-amber-500',
    },
    {
      title: 'Fats',
      value: totals.fats,
      goal: GOALS.fats,
      unit: 'g',
      icon: <Droplets className="h-6 w-6 text-lime-500" />,
      color: 'bg-lime-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {summaryItems.map((item) => (
        <Card key={item.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
            {item.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(item.value)}
              <span className="text-xs text-muted-foreground">/{item.goal}{item.unit}</span>
            </div>
            <Progress value={(item.value / item.goal) * 100} className="mt-2 h-2" indicatorClassName={item.color} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// A small sub-component to allow passing custom class for the indicator
const CustomProgress = ({ value, className, indicatorClassName }: { value: number; className?: string; indicatorClassName?: string }) => {
    return (
        <ProgressPrimitive.Root
            className={cn("relative h-4 w-full overflow-hidden rounded-full bg-secondary", className)}
        >
            <ProgressPrimitive.Indicator
                className={cn("h-full w-full flex-1 bg-primary transition-all", indicatorClassName)}
                style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
            />
        </ProgressPrimitive.Root>
    )
}

import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"
import { cn } from "@/lib/utils"

Progress.defaultProps = {
    ...Progress.defaultProps,
    indicatorClassName: ""
}
