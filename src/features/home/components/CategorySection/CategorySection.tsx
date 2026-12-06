import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { RecipeImage } from '@/components/ui/recipe-image';
import type { MealCategory } from '@/types/meal';

interface CategorySectionProps {
  categories: MealCategory[];
}

const popularCategories = ['Seafood', 'Chicken', 'Dessert', 'Pasta', 'Vegetarian'];

export function CategorySection({ categories }: CategorySectionProps) {
  const displayedCategories = popularCategories
    .map((name) =>
      categories.find((category) => category.strCategory.toLowerCase() === name.toLowerCase()),
    )
    .filter((category): category is MealCategory => Boolean(category));

  return (
    <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div className="mb-7 flex items-end justify-between">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Explore flavors
          </span>

          <h2 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">Browse by category</h2>

          <p className="mt-2 text-sm text-muted">Find something delicious for every craving.</p>
        </div>

        <Link
          href="/explore"
          className="hidden items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark sm:inline-flex"
        >
          Explore all
          <ArrowRight size={16} />
        </Link>
      </div>

      {displayedCategories.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {displayedCategories.map((category) => (
            <Link
              key={category.idCategory}
              href={`/explore?category=${encodeURIComponent(category.strCategory)}`}
              className="group overflow-hidden rounded-card bg-surface shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
            >
              <RecipeImage
                src={category.strCategoryThumb}
                alt={category.strCategory}
                className="aspect-square"
                sizes="(max-width: 640px) 50vw, 20vw"
              />

              <div className="p-4">
                <h3 className="font-semibold transition-colors group-hover:text-primary">
                  {category.strCategory}
                </h3>

                <p className="mt-1 text-xs text-muted">Explore recipes</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="rounded-card bg-surface p-8 text-center text-sm text-muted">
          Categories are currently unavailable.
        </p>
      )}
    </section>
  );
}
