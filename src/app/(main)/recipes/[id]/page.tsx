import { auth } from '@/auth';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { buttonVariants } from '@/components/ui/button';
import { RecipeDetails } from '@/features/recipes/components/RecipeDetails';
import { getFavoritesForUser } from '@/lib/api/mockapi';
import { getMealById } from '@/lib/api/mealdb';

interface RecipePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function RecipePage({ params }: RecipePageProps) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  const [mealResult] = await Promise.allSettled([getMealById(id)]);

  if (mealResult.status === 'rejected') {
    return (
      <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div
          role="alert"
          className="rounded-card border border-danger/20 bg-surface px-6 py-12 text-center"
        >
          <h1 className="text-2xl font-bold text-foreground">We couldn&apos;t load this recipe.</h1>
          <p className="mt-2 text-muted">Please try again in a moment.</p>
          <Link
            href="/explore"
            className={buttonVariants({ variant: 'outline', className: 'mt-6' })}
          >
            Back to Explore
          </Link>
        </div>
      </main>
    );
  }

  const meal = mealResult.value;

  if (!meal) {
    notFound();
  }

  const session = await auth();
  let isFavorite = false;

  if (session?.user.id) {
    try {
      const favorites = await getFavoritesForUser(session.user.id);
      isFavorite = favorites.some((favorite) => favorite.recipeId === meal.idMeal);
    } catch (error) {
      console.error('Failed to load favorite recipe status:', error);
    }
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <RecipeDetails meal={meal} isFavorite={isFavorite} />
    </main>
  );
}
