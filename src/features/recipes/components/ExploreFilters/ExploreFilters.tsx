import Link from 'next/link';

import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { MealCategory } from '@/types/meal';

interface ExploreFiltersProps {
  categories: MealCategory[];
  selectedCategory?: string;
  searchQuery?: string;
}

export function ExploreFilters({
  categories,
  selectedCategory,
  searchQuery = '',
}: ExploreFiltersProps) {
  return (
    <section className="space-y-5">
      <form
        action="/explore"
        method="get"
        role="search"
        aria-label="Search recipes"
        className="flex flex-col gap-3 sm:flex-row"
      >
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
      </form>

      <div>
        <p className="mb-3 text-sm font-semibold text-foreground">Browse by category</p>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/explore"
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
              selectedCategory?.toLowerCase() === category.strCategory.toLowerCase();

            return (
              <Link
                key={category.idCategory}
                href={`/explore?category=${encodeURIComponent(category.strCategory)}`}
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
