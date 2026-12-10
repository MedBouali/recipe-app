'use client';

import { useState, useTransition } from 'react';
import { HeartOff } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { RecipeCard } from '@/features/recipes/components/RecipeCard/RecipeCard';
import type { Favorite } from '@/types/favorite';
import { removeFavoriteAction } from '../actions';

interface FavoriteRecipeCardProps {
  favorite: Favorite;
}

export function FavoriteRecipeCard({ favorite }: FavoriteRecipeCardProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function removeFavorite() {
    setError(null);
    startTransition(async () => {
      try {
        const result = await removeFavoriteAction(favorite.id);

        if (!result.success) {
          setError(result.message ?? 'We could not remove this recipe. Please try again.');
        }
      } catch {
        setError('We could not remove this recipe. Please try again.');
      }
    });
  }

  return (
    <RecipeCard
      meal={{
        idMeal: favorite.recipeId,
        strMeal: favorite.recipeName,
        strMealThumb: favorite.recipeImage,
      }}
      action={
        <div className="w-full">
          <Button
            variant="destructive"
            className="w-full"
            onClick={removeFavorite}
            disabled={isPending}
            aria-label={`Remove ${favorite.recipeName} from favorites`}
          >
            <HeartOff size={16} aria-hidden="true" />
            {isPending ? 'Removing...' : 'Remove from cookbook'}
          </Button>
          {error && (
            <p role="alert" className="mt-2 text-sm text-danger">
              {error}
            </p>
          )}
        </div>
      }
    />
  );
}
