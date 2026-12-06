import Link from 'next/link';

import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { MealArea, MealCategory, MealIngredient } from '@/types/meal';

interface ExploreFiltersProps {
  categories: MealCategory[];
  areas?: MealArea[];
  ingredients?: MealIngredient[];
  selectedCategory?: string;
  selectedArea?: string;
  selectedIngredient?: string;
  searchQuery?: string;
}

function createExploreHref(filters: {
  searchQuery?: string;
  category?: string;
  area?: string;
  ingredient?: string;
}) {
  const params = new URLSearchParams();

  if (filters.searchQuery) params.set('search', filters.searchQuery);
  if (filters.category) params.set('category', filters.category);
  if (filters.area) params.set('area', filters.area);
  if (filters.ingredient) params.set('ingredient', filters.ingredient);

  const query = params.toString();

  return query ? `/explore?${query}` : '/explore';
}

export function ExploreFilters({
  categories,
  areas = [],
  ingredients = [],
  selectedCategory = '',
  selectedArea = '',
  selectedIngredient = '',
  searchQuery = '',
}: ExploreFiltersProps) {
  const currentFilters = {
    searchQuery,
    area: selectedArea,
    ingredient: selectedIngredient,
  };
  const uniqueAreas = [...new Set(areas.map((area) => area.strArea))];
  const uniqueIngredients = [...new Set(ingredients.map((ingredient) => ingredient.strIngredient))];

  return (
    <section className="space-y-6">
      <form
        action="/explore"
        method="get"
        role="search"
        aria-label="Search and filter recipes"
        className="space-y-4"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            type="search"
            name="search"
            defaultValue={searchQuery}
            placeholder="Search delicious recipes..."
            aria-label="Search recipes by name"
            className="min-h-12 flex-1"
          />

          <Button type="submit" size="lg">
            Search
          </Button>
        </div>

        {selectedCategory && <input type="hidden" name="category" value={selectedCategory} />}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="area-filter"
              className="mb-2 block text-sm font-semibold text-foreground"
            >
              Cuisine
            </label>

            <select
              id="area-filter"
              name="area"
              defaultValue={selectedArea}
              className="h-11 w-full rounded-input border border-border bg-surface px-4 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <option value="">All cuisines</option>
              {uniqueAreas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="ingredient-filter"
              className="mb-2 block text-sm font-semibold text-foreground"
            >
              Main ingredient
            </label>

            <select
              id="ingredient-filter"
              name="ingredient"
              defaultValue={selectedIngredient}
              className="h-11 w-full rounded-input border border-border bg-surface px-4 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <option value="">All ingredients</option>
              {uniqueIngredients.map((ingredient) => (
                <option key={ingredient} value={ingredient}>
                  {ingredient}
                </option>
              ))}
            </select>
          </div>
        </div>
      </form>

      <div>
        <p className="mb-3 text-sm font-semibold text-foreground">Browse by category</p>

        <div className="flex flex-wrap gap-2">
          <Link
            href={createExploreHref(currentFilters)}
            aria-current={!selectedCategory ? 'page' : undefined}
            className={buttonVariants({
              variant: !selectedCategory ? 'primary' : 'outline',
              size: 'sm',
            })}
          >
            All
          </Link>

          {categories.map((category) => {
            const isSelected =
              selectedCategory.toLowerCase() === category.strCategory.toLowerCase();

            return (
              <Link
                key={category.idCategory}
                href={createExploreHref({
                  ...currentFilters,
                  category: category.strCategory,
                })}
                aria-current={isSelected ? 'page' : undefined}
                className={buttonVariants({
                  variant: isSelected ? 'primary' : 'outline',
                  size: 'sm',
                })}
              >
                {category.strCategory}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
