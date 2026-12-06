import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

import { RecipeImage } from '@/components/ui/recipe-image';
import type { Meal } from '@/types/meal';

interface FeaturedRecipeProps {
  meal: Meal | null;
}

export function FeaturedRecipe({ meal }: FeaturedRecipeProps) {
  if (!meal) {
    return null;
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Today`s inspiration
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">Featured recipe</h2>
        </div>

        <Sparkles className="text-secondary" size={28} />
      </div>

      <div className="grid overflow-hidden rounded-card bg-surface shadow-card md:grid-cols-2">
        <RecipeImage
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="min-h-64 aspect-[4/3] md:aspect-auto"
          sizes="(max-width: 768px) 100vw, 50vw"
          loading="eager"
        />

        <div className="flex flex-col justify-center p-7 md:p-10">
          <div className="flex flex-wrap gap-2">
            {meal.strCategory && (
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {meal.strCategory}
              </span>
            )}

            {meal.strArea && (
              <span className="rounded-full bg-secondary/20 px-3 py-1 text-xs font-semibold text-foreground">
                {meal.strArea}
              </span>
            )}
          </div>

          <h3 className="mt-5 text-2xl font-bold leading-tight md:text-3xl">{meal.strMeal}</h3>

          <p className="mt-4 line-clamp-3 text-sm leading-7 text-muted">{meal.strInstructions}</p>

          <Link
            href={`/recipes/${meal.idMeal}`}
            className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            View recipe
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
