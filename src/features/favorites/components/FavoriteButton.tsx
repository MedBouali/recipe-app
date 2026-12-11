'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';
import type { ToggleFavoriteInput } from '@/features/favorites/actions';
import { useFavoriteToggle } from '@/features/favorites/hooks/useFavoriteToggle';

interface FavoriteButtonProps {
  recipe: ToggleFavoriteInput;
  initialIsFavorite: boolean;
  className?: string;
}

export function FavoriteButton({
  recipe,
  initialIsFavorite,
  className,
}: FavoriteButtonProps) {
  const { isFavorite, isPending, notice, toggleFavorite } = useFavoriteToggle(
    recipe,
    initialIsFavorite,
  );
  const action = isFavorite ? 'Remove' : 'Add';

  return (
    <div className={className}>
      <Button
        variant={isFavorite ? 'secondary' : 'outline'}
        className={cn('w-full', isFavorite && 'text-primary hover:text-primary-dark')}
        onClick={toggleFavorite}
        disabled={isPending}
        aria-label={`${action} ${recipe.recipeName} ${isFavorite ? 'from' : 'to'} favorites`}
        aria-pressed={isFavorite}
        aria-busy={isPending}
      >
        <Heart
          size={18}
          aria-hidden="true"
          className={cn(isFavorite && 'fill-current')}
        />
        {isPending
          ? isFavorite
            ? 'Removing...'
            : 'Saving...'
          : isFavorite
            ? 'Remove from Favorites'
            : 'Add to Favorites'}
      </Button>

      {notice && (
        <p
          role={notice.kind === 'error' || notice.kind === 'unauthenticated' ? 'alert' : 'status'}
          className={cn(
            'mt-2 text-sm',
            notice.kind === 'error'
              ? 'text-danger'
              : notice.kind === 'success'
                ? 'text-success'
                : 'text-muted',
          )}
        >
          {notice.message}{' '}
          {notice.kind === 'unauthenticated' && (
            <Link href="/login" className="font-semibold text-primary underline underline-offset-2">
              Sign in
            </Link>
          )}
        </p>
      )}
    </div>
  );
}
