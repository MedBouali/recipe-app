import Link from 'next/link';
import { BookHeart, Utensils } from 'lucide-react';

import { buttonVariants } from '@/components/ui/button';
import { FavoriteRecipeCard } from '@/features/favorites/components/FavoriteRecipeCard';
import type { Favorite } from '@/types/favorite';

interface FavoritesContentProps {
  favorites: Favorite[] | null;
}

export function FavoritesContent({ favorites }: FavoritesContentProps) {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-9">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
          Your personal recipe collection
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          My Cookbook
        </h1>
        <p className="mt-3 max-w-2xl text-muted">
          Find all the recipes you&apos;ve saved in one place, ready for whenever inspiration
          strikes.
        </p>
      </header>

      {favorites === null ? (
        <div
          role="alert"
          className="rounded-card border border-danger/20 bg-surface px-6 py-12 text-center"
        >
          <h2 className="text-xl font-semibold text-foreground">
            We couldn&apos;t load your cookbook.
          </h2>
          <p className="mt-2 text-sm text-muted">Please try again in a moment.</p>
        </div>
      ) : favorites.length === 0 ? (
        <section
          aria-labelledby="empty-cookbook-heading"
          className="rounded-card border border-border bg-surface px-6 py-14 text-center shadow-card sm:px-10 sm:py-16"
        >
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <BookHeart size={30} aria-hidden="true" />
          </div>
          <h2
            id="empty-cookbook-heading"
            className="mt-5 text-2xl font-bold tracking-tight text-foreground"
          >
            Your cookbook is empty
          </h2>
          <p className="mx-auto mt-3 max-w-md text-muted">
            Explore delicious recipes and save the ones you love. They&apos;ll be waiting here when
            you&apos;re ready to cook.
          </p>
          <Link
            href="/explore"
            className={buttonVariants({ variant: 'primary', size: 'lg', className: 'mt-7' })}
          >
            <Utensils size={18} aria-hidden="true" />
            Explore recipes
          </Link>
        </section>
      ) : (
        <section aria-label="Saved recipes">
          <p className="mb-5 text-sm text-muted">
            {favorites.length} {favorites.length === 1 ? 'recipe' : 'recipes'} saved
          </p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {favorites.map((favorite) => (
              <FavoriteRecipeCard key={favorite.id} favorite={favorite} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
