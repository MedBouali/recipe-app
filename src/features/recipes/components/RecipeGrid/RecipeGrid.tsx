'use client';

import { useMemo, useState } from 'react';
import { Grid2X2, List as ListIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import type { MealSummary } from '@/types/meal';
import { RecipeCard } from '../RecipeCard/RecipeCard';

type SortOrder = 'asc' | 'desc';
type ViewMode = 'grid' | 'list';

interface RecipeGridProps {
  meals: MealSummary[];
  favoriteRecipeIds?: string[];
}

export function RecipeGrid({ meals, favoriteRecipeIds = [] }: RecipeGridProps) {
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const sortedMeals = useMemo(() => {
    return [...meals].sort((a, b) => {
      const comparison = a.strMeal.localeCompare(b.strMeal);

      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }, [meals, sortOrder]);

  if (meals.length === 0) {
    return (
      <div className="rounded-card border border-dashed border-border bg-surface px-6 py-16 text-center">
        <p className="text-lg font-semibold text-foreground">No recipes found</p>
        <p className="mt-2 text-sm text-muted">
          Try another search or choose a different category.
        </p>
      </div>
    );
  }

  return (
    <section aria-label="Recipe results" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <label htmlFor="recipe-sort" className="text-sm font-medium text-foreground">
            Sort by
          </label>

          <select
            id="recipe-sort"
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value as SortOrder)}
            className="h-10 rounded-input border border-border bg-surface px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <option value="asc">Name: A–Z</option>
            <option value="desc">Name: Z–A</option>
          </select>
        </div>

        <div
          className="flex items-center gap-1 rounded-button border border-border bg-surface p-1"
          role="group"
          aria-label="Recipe layout"
        >
          <Button
            variant={viewMode === 'grid' ? 'primary' : 'ghost'}
            size="icon"
            aria-label="Grid view"
            aria-pressed={viewMode === 'grid'}
            onClick={() => setViewMode('grid')}
          >
            <Grid2X2 size={18} />
          </Button>

          <Button
            variant={viewMode === 'list' ? 'primary' : 'ghost'}
            size="icon"
            aria-label="List view"
            aria-pressed={viewMode === 'list'}
            onClick={() => setViewMode('list')}
          >
            <ListIcon size={18} />
          </Button>
        </div>
      </div>

      <div
        className={
          viewMode === 'grid'
            ? 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
            : 'flex flex-col gap-4'
        }
      >
        {sortedMeals.map((meal) => (
          <RecipeCard
            key={meal.idMeal}
            meal={meal}
            layout={viewMode}
            isFavorite={favoriteRecipeIds.includes(meal.idMeal)}
          />
        ))}
      </div>
    </section>
  );
}
