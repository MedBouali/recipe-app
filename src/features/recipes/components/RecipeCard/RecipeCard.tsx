import Link from 'next/link';

import { Card } from '@/components/ui/card';
import { RecipeImage } from '@/components/ui/recipe-image';
import { FavoriteButton } from '@/features/favorites/components/FavoriteButton';
import type { MealSummary } from '@/types/meal';

interface RecipeCardProps {
  meal: MealSummary;
  layout?: 'grid' | 'list';
  isFavorite?: boolean;
}

export function RecipeCard({ meal, layout = 'grid', isFavorite = false }: RecipeCardProps) {
  const isList = layout === 'list';

  return (
    <article className="h-full">
      <Card
        className={`group h-full overflow-hidden transition-all duration-300 hover:shadow-card-hover ${
          isList ? 'flex flex-col sm:flex-row' : ''
        }`}
      >
        <Link
          href={`/recipes/${meal.idMeal}`}
          aria-label={`View recipe: ${meal.strMeal}`}
          className={isList ? 'flex flex-1 flex-col sm:flex-row' : 'block'}
        >
          <RecipeImage
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className={
              isList ? 'aspect-[4/3] w-full sm:aspect-auto sm:w-56' : 'aspect-[4/3] w-full'
            }
            sizes={
              isList
                ? '(max-width: 640px) 100vw, 224px'
                : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
            }
          />

          <div className="flex flex-1 flex-col justify-center p-4">
            <h2 className="line-clamp-2 text-base font-semibold text-foreground transition-colors group-hover:text-primary sm:text-lg">
              {meal.strMeal}
            </h2>

            <p className="mt-2 text-sm text-muted">View recipe</p>
          </div>
        </Link>

        <div className={`px-4 pb-4 ${isList ? 'sm:flex sm:items-center' : ''}`}>
          <FavoriteButton
            recipe={{
              recipeId: meal.idMeal,
              recipeImage: meal.strMealThumb,
              recipeName: meal.strMeal,
            }}
            initialIsFavorite={isFavorite}
          />
        </div>
      </Card>
    </article>
  );
}
