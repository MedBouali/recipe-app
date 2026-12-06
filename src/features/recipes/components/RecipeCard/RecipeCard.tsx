import Link from 'next/link';

import { Card } from '@/components/ui/card';
import { RecipeImage } from '@/components/ui/recipe-image';
import type { MealSummary } from '@/types/meal';

interface RecipeCardProps {
  meal: MealSummary;
}

export function RecipeCard({ meal }: RecipeCardProps) {
  return (
    <article className="group">
      <Card className="overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
        <Link
          href={`/recipes/${meal.idMeal}`}
          aria-label={`View recipe: ${meal.strMeal}`}
          className="block"
        >
          <RecipeImage
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="aspect-[4/3] w-full"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          <div className="p-4">
            <h2 className="line-clamp-2 text-base font-semibold text-foreground transition-colors group-hover:text-primary sm:text-lg">
              {meal.strMeal}
            </h2>

            <p className="mt-2 text-sm text-muted">View recipe</p>
          </div>
        </Link>
      </Card>
    </article>
  );
}
