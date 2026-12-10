'use server';

import { revalidatePath } from 'next/cache';

import { requireAuth } from '@/lib/auth/require-auth';
import { removeFavoriteForUser } from '@/lib/api/mockapi';

export interface RemoveFavoriteResult {
  success: boolean;
  message?: string;
}

export async function removeFavoriteAction(favoriteId: string): Promise<RemoveFavoriteResult> {
  const session = await requireAuth('/favorites');

  if (!favoriteId) {
    return { success: false, message: 'We could not identify this saved recipe.' };
  }

  try {
    const removed = await removeFavoriteForUser(favoriteId, session.user.id);

    if (!removed) {
      return { success: false, message: 'This saved recipe could not be found.' };
    }

    revalidatePath('/favorites');

    return { success: true };
  } catch (error) {
    console.error('Failed to remove favorite:', error);

    return {
      success: false,
      message: 'We could not remove this recipe. Please try again.',
    };
  }
}
