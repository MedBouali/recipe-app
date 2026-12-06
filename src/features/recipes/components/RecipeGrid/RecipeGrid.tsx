import { Card } from '@/components/ui/card';
import type { MealSummary } from '@/types/meal';

import { RecipeCard } from '../RecipeCard/RecipeCard';

interface RecipeGridProps {
  meals: MealSummary[];
}

export function RecipeGrid({ meals }: RecipeGridProps) {
  if (meals.length === 0) {
    return (
      <Card className="border-dashed px-6 py-16 text-center shadow-none">
        <p className="text-lg font-semibold text-foreground">No recipes found</p>

        <p className="mt-2 text-sm text-muted">
          Try another search or choose a different category.
        </p>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {meals.map((meal) => (
        <RecipeCard key={meal.idMeal} meal={meal} />
      ))}
    </div>
  );
}
