'use server';

import { revalidatePath } from 'next/cache';

import { auth } from '@/auth';
import {
  createFavoriteForUser,
  getFavoritesForUser,
  removeFavoriteForUser,
} from '@/lib/api/mockapi';
import { requireAuth } from '@/lib/auth/require-auth';

export interface RemoveFavoriteResult {
  success: boolean;
  message?: string;
}

export interface ToggleFavoriteInput {
  recipeId: string;
  recipeImage: string;
  recipeName: string;
}

export type ToggleFavoriteResult =
  | { status: 'success'; isFavorite: boolean; message: string }
  | { status: 'unauthenticated' }
  | { status: 'error'; message: string };

async function removeOwnedFavorite(id: string, userId: string): Promise<boolean> {
  const removed = await removeFavoriteForUser(id, userId);

  if (removed) {
    revalidateFavoritePages();
  }

  return removed;
}

function revalidateFavoritePages() {
  revalidatePath('/favorites');
  revalidatePath('/explore');
  revalidatePath('/recipes/[id]', 'page');
}

export async function removeFavoriteAction(favoriteId: string): Promise<RemoveFavoriteResult> {
  const session = await requireAuth('/favorites');

  if (!favoriteId) {
    return { success: false, message: 'We could not identify this saved recipe.' };
  }

  try {
    const removed = await removeOwnedFavorite(favoriteId, session.user.id);

    if (!removed) {
      return { success: false, message: 'This saved recipe could not be found.' };
    }

    return { success: true };
  } catch (error) {
    console.error('Failed to remove favorite:', error);

    return {
      success: false,
      message: 'We could not remove this recipe. Please try again.',
    };
  }
}

export async function toggleFavoriteAction(
  recipe: ToggleFavoriteInput,
): Promise<ToggleFavoriteResult> {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return { status: 'unauthenticated' };
  }

  if (
    !recipe ||
    typeof recipe.recipeId !== 'string' ||
    !recipe.recipeId.trim() ||
    typeof recipe.recipeName !== 'string' ||
    !recipe.recipeName.trim() ||
    typeof recipe.recipeImage !== 'string' ||
    !recipe.recipeImage.trim()
  ) {
    return { status: 'error', message: 'This recipe could not be saved.' };
  }

  try {
    const favorites = await getFavoritesForUser(userId);
    const existingFavorite = favorites.find((favorite) => favorite.recipeId === recipe.recipeId);

    if (existingFavorite) {
      const removed = await removeOwnedFavorite(existingFavorite.id, userId);

      if (!removed) {
        return {
          status: 'error',
          message: 'We could not remove this recipe. Please try again.',
        };
      }

      return {
        status: 'success',
        isFavorite: false,
        message: 'Removed from your cookbook.',
      };
    }

    await createFavoriteForUser({
      recipeId: recipe.recipeId,
      recipeImage: recipe.recipeImage,
      recipeName: recipe.recipeName,
      userId,
    });
    revalidateFavoritePages();

    return {
      status: 'success',
      isFavorite: true,
      message: 'Added to your cookbook.',
    };
  } catch (error) {
    console.error('Failed to toggle favorite:', error);

    return {
      status: 'error',
      message: 'We could not update your cookbook. Please try again.',
    };
  }
}
