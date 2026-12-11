import { auth } from '@/auth';
import { ExploreFilters } from '@/features/recipes/components/ExploreFilters/ExploreFilters';
import { RecipeGrid } from '@/features/recipes/components/RecipeGrid/RecipeGrid';
import { getFavoritesForUser } from '@/lib/api/mockapi';
import {
  getAreas,
  getCategories,
  getIngredients,
  getMealsByArea,
  getMealsByCategory,
  getMealsByIngredient,
  searchMeals,
} from '@/lib/api/mealdb';
import type { MealSummary } from '@/types/meal';

interface ExplorePageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
    area?: string;
    ingredient?: string;
  }>;
}

async function getExploreMeals(filters: {
  searchQuery: string;
  category: string;
  area: string;
  ingredient: string;
}): Promise<MealSummary[]> {
  const requests: Promise<MealSummary[]>[] = [];

  if (filters.searchQuery) {
    requests.push(searchMeals(filters.searchQuery));
  }

  if (filters.category) {
    requests.push(getMealsByCategory(filters.category));
  }

  if (filters.area) {
    requests.push(getMealsByArea(filters.area));
  }

  if (filters.ingredient) {
    requests.push(getMealsByIngredient(filters.ingredient));
  }

  if (requests.length === 0) {
    requests.push(getMealsByCategory('Chicken'));
  }

  const resultSets = await Promise.all(requests);

  if (resultSets.length === 1) {
    return resultSets[0];
  }

  const remainingIds = resultSets
    .slice(1)
    .map((meals) => new Set(meals.map((meal) => meal.idMeal)));

  return resultSets[0].filter((meal) => remainingIds.every((ids) => ids.has(meal.idMeal)));
}

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const params = await searchParams;

  const filters = {
    searchQuery: params.search?.trim() ?? '',
    category: params.category?.trim() ?? '',
    area: params.area?.trim() ?? '',
    ingredient: params.ingredient?.trim() ?? '',
  };

  const [categoriesResult, areasResult, ingredientsResult, mealsResult] = await Promise.allSettled([
    getCategories(),
    getAreas(),
    getIngredients(),
    getExploreMeals(filters),
  ]);

  const categories = categoriesResult.status === 'fulfilled' ? categoriesResult.value : [];

  const areas = areasResult.status === 'fulfilled' ? areasResult.value : [];

  const ingredients = ingredientsResult.status === 'fulfilled' ? ingredientsResult.value : [];

  const meals = mealsResult.status === 'fulfilled' ? mealsResult.value : [];

  const session = await auth();
  let favoriteRecipeIds: string[] = [];

  if (session?.user.id) {
    try {
      favoriteRecipeIds = (await getFavoritesForUser(session.user.id)).map(
        (favorite) => favorite.recipeId,
      );
    } catch (error) {
      console.error('Failed to load favorite recipe IDs:', error);
    }
  }

  const heading = filters.searchQuery
    ? `Results for "${filters.searchQuery}"`
    : filters.category
      ? `${filters.category} recipes`
      : filters.area
        ? `${filters.area} recipes`
        : filters.ingredient
          ? `${filters.ingredient} recipes`
          : 'Popular recipes';

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
          Find your next favorite
        </p>

        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Explore recipes
        </h1>

        <p className="mt-3 max-w-2xl text-muted">
          Discover delicious meals, explore different cuisines, and find inspiration for your next
          cooking adventure.
        </p>
      </header>

      <div className="mb-10">
        <ExploreFilters
          categories={categories}
          areas={areas}
          ingredients={ingredients}
          selectedCategory={filters.category}
          selectedArea={filters.area}
          selectedIngredient={filters.ingredient}
          searchQuery={filters.searchQuery}
        />
      </div>

      <section aria-labelledby="recipe-results-heading">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 id="recipe-results-heading" className="text-xl font-bold text-foreground sm:text-2xl">
            {heading}
          </h2>

          {mealsResult.status === 'fulfilled' && (
            <span className="text-sm text-muted">
              {meals.length} {meals.length === 1 ? 'recipe' : 'recipes'}
            </span>
          )}
        </div>

        {mealsResult.status === 'rejected' ? (
          <div
            role="alert"
            className="rounded-card border border-danger/20 bg-surface px-6 py-12 text-center"
          >
            <p className="font-semibold text-foreground">We couldn&apos;t load the recipes.</p>
            <p className="mt-2 text-sm text-muted">Please try again in a moment.</p>
          </div>
        ) : (
          <RecipeGrid meals={meals} favoriteRecipeIds={favoriteRecipeIds} />
        )}
      </section>
    </div>
  );
}
