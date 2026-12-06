import { ExploreFilters } from '@/features/recipes/components/ExploreFilters/ExploreFilters';
import { RecipeGrid } from '@/features/recipes/components/RecipeGrid/RecipeGrid';
import { getCategories, getMealsByCategory, searchMeals } from '@/lib/api/mealdb';

interface ExplorePageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
  }>;
}

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const params = await searchParams;
  const searchQuery = params.search?.trim() ?? '';
  const selectedCategory = params.category?.trim() ?? '';

  const recipeRequest = searchQuery
    ? searchMeals(searchQuery)
    : getMealsByCategory(selectedCategory || 'Chicken');

  const [categoriesResult, mealsResult] = await Promise.allSettled([
    getCategories(),
    recipeRequest,
  ]);

  const categories = categoriesResult.status === 'fulfilled' ? categoriesResult.value : [];

  const meals = mealsResult.status === 'fulfilled' ? mealsResult.value : [];

  const heading = searchQuery
    ? `Results for "${searchQuery}"`
    : selectedCategory
      ? `${selectedCategory} recipes`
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
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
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
            <p className="font-semibold text-foreground">We couldn`t load the recipes.</p>
            <p className="mt-2 text-sm text-muted">Please try again in a moment.</p>
          </div>
        ) : (
          <RecipeGrid meals={meals} />
        )}
      </section>
    </div>
  );
}
