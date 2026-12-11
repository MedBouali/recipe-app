import { RecipeCard } from '@/features/recipes/components/RecipeCard/RecipeCard';
import type { Favorite } from '@/types/favorite';

interface FavoriteRecipeCardProps {
  favorite: Favorite;
}

export function FavoriteRecipeCard({ favorite }: FavoriteRecipeCardProps) {
  return (
    <RecipeCard
      meal={{
        idMeal: favorite.recipeId,
        strMeal: favorite.recipeName,
        strMealThumb: favorite.recipeImage,
      }}
      isFavorite
    />
  );
}
