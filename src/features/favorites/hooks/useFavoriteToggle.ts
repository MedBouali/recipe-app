'use client';

import { useState, useTransition } from 'react';

import {
  toggleFavoriteAction,
  type ToggleFavoriteInput,
} from '@/features/favorites/actions';

interface FavoriteNotice {
  kind: 'error' | 'success' | 'unauthenticated';
  message: string;
}

export function useFavoriteToggle(recipe: ToggleFavoriteInput, initialIsFavorite: boolean) {
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite);
  const [notice, setNotice] = useState<FavoriteNotice | null>(null);
  const [isPending, startTransition] = useTransition();

  function toggleFavorite() {
    setNotice(null);
    startTransition(async () => {
      try {
        const result = await toggleFavoriteAction(recipe);

        if (result.status === 'unauthenticated') {
          setNotice({
            kind: 'unauthenticated',
            message: 'Sign in to add recipes to your cookbook.',
          });
          return;
        }

        if (result.status === 'error') {
          setNotice({ kind: 'error', message: result.message });
          return;
        }

        setIsFavorite(result.isFavorite);
        setNotice({ kind: 'success', message: result.message });
      } catch {
        setNotice({
          kind: 'error',
          message: 'We could not update your cookbook. Please try again.',
        });
      }
    });
  }

  return { isFavorite, isPending, notice, toggleFavorite };
}
