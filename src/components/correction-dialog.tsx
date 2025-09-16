'use client';

import { useState } from 'react';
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
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';

interface CorrectionDialogProps {
  analysis: Meal | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSubmit: (correctedIngredients: string) => Promise<void>;
}

export default function CorrectionDialog({
  analysis,
  isOpen,
  onOpenChange,
  onSubmit,
}: CorrectionDialogProps) {
  const [correctedIngredients, setCorrectedIngredients] = useState(analysis?.ingredients || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!analysis) return null;

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await onSubmit(correctedIngredients);
    setIsSubmitting(false);
  };
  
  // Update local state if the analysis prop changes (e.g., new image uploaded)
  if (isOpen && correctedIngredients !== analysis.ingredients && !isSubmitting) {
    setCorrectedIngredients(analysis.ingredients);
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Correct Ingredients</DialogTitle>
          <DialogDescription>
            Edit the list of ingredients below to improve the analysis. This also helps our AI learn!
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
            <div className="space-y-2">
                <Label htmlFor="ingredients">Ingredients</Label>
                <Textarea
                    id="ingredients"
                    value={correctedIngredients}
                    onChange={(e) => setCorrectedIngredients(e.target.value)}
                    placeholder="e.g., chicken breast, broccoli, olive oil"
                    rows={5}
                    disabled={isSubmitting}
                />
            </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Re-analyzing...
              </>
            ) : (
              'Submit & Re-analyze'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
