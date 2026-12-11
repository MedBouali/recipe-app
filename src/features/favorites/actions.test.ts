import { beforeEach, describe, expect, it, vi } from 'vitest';

import { removeFavoriteAction, toggleFavoriteAction } from './actions';
import {
  createFavoriteForUser,
  getFavoritesForUser,
  removeFavoriteForUser,
} from '@/lib/api/mockapi';
import { requireAuth } from '@/lib/auth/require-auth';

const { authMock, revalidatePathMock } = vi.hoisted(() => ({
  authMock: vi.fn(),
  revalidatePathMock: vi.fn(),
}));

vi.mock('next/cache', () => ({
  revalidatePath: revalidatePathMock,
}));

vi.mock('@/lib/api/mockapi', () => ({
  createFavoriteForUser: vi.fn(),
  getFavoritesForUser: vi.fn(),
  removeFavoriteForUser: vi.fn(),
}));

vi.mock('@/auth', () => ({
  auth: authMock,
}));

vi.mock('@/lib/auth/require-auth', () => ({
  requireAuth: vi.fn(),
}));

const favorite = {
  recipeId: '52772',
  recipeImage: 'https://example.com/recipe.jpg',
  recipeName: 'Teriyaki Chicken',
  userId: 'user-1',
  id: 'favorite-1',
  createdAt: '2026-12-09T11:32:36.637Z',
  updatedAt: '2026-12-09T11:32:36.637Z',
};

describe('removeFavoriteAction', () => {
  beforeEach(() => {
    authMock.mockReset();
    vi.mocked(requireAuth).mockReset();
    vi.mocked(createFavoriteForUser).mockReset();
    vi.mocked(getFavoritesForUser).mockReset();
    vi.mocked(removeFavoriteForUser).mockReset();
    revalidatePathMock.mockReset();
    authMock.mockResolvedValue(null);
    vi.mocked(requireAuth).mockResolvedValue({
      user: { id: 'user-1' },
      expires: '2099-01-01T00:00:00.000Z',
    });
  });

  it('uses the authenticated user and refreshes the cookbook after removal', async () => {
    vi.mocked(removeFavoriteForUser).mockResolvedValue(true);

    await expect(removeFavoriteAction('favorite-1')).resolves.toEqual({ success: true });

    expect(removeFavoriteForUser).toHaveBeenCalledWith('favorite-1', 'user-1');
    expect(revalidatePathMock).toHaveBeenCalledWith('/favorites');
  });

  it('does not refresh the page if the favorite was not removed', async () => {
    vi.mocked(removeFavoriteForUser).mockResolvedValue(false);

    await expect(removeFavoriteAction('favorite-1')).resolves.toMatchObject({
      success: false,
    });

    expect(revalidatePathMock).not.toHaveBeenCalled();
  });
});

describe('toggleFavoriteAction', () => {
  beforeEach(() => {
    authMock.mockReset();
    vi.mocked(createFavoriteForUser).mockReset();
    vi.mocked(getFavoritesForUser).mockReset();
    vi.mocked(removeFavoriteForUser).mockReset();
    revalidatePathMock.mockReset();
    authMock.mockResolvedValue({
      user: { id: 'user-1' },
      expires: '2099-01-01T00:00:00.000Z',
    });
  });

  it('creates a favorite using the authenticated user ID', async () => {
    vi.mocked(getFavoritesForUser).mockResolvedValue([]);
    vi.mocked(createFavoriteForUser).mockResolvedValue(favorite);

    await expect(
      toggleFavoriteAction({
        recipeId: favorite.recipeId,
        recipeImage: favorite.recipeImage,
        recipeName: favorite.recipeName,
      }),
    ).resolves.toMatchObject({ status: 'success', isFavorite: true });

    expect(createFavoriteForUser).toHaveBeenCalledWith({
      recipeId: favorite.recipeId,
      recipeImage: favorite.recipeImage,
      recipeName: favorite.recipeName,
      userId: 'user-1',
    });
    expect(revalidatePathMock).toHaveBeenCalledWith('/favorites');
  });

  it('removes an existing favorite without creating a duplicate', async () => {
    vi.mocked(getFavoritesForUser).mockResolvedValue([favorite]);
    vi.mocked(removeFavoriteForUser).mockResolvedValue(true);

    await expect(
      toggleFavoriteAction({
        recipeId: favorite.recipeId,
        recipeImage: favorite.recipeImage,
        recipeName: favorite.recipeName,
      }),
    ).resolves.toMatchObject({ status: 'success', isFavorite: false });

    expect(removeFavoriteForUser).toHaveBeenCalledWith(favorite.id, 'user-1');
    expect(createFavoriteForUser).not.toHaveBeenCalled();
  });

  it('does not make API requests for unauthenticated users', async () => {
    authMock.mockResolvedValue(null);

    await expect(
      toggleFavoriteAction({
        recipeId: favorite.recipeId,
        recipeImage: favorite.recipeImage,
        recipeName: favorite.recipeName,
      }),
    ).resolves.toEqual({ status: 'unauthenticated' });

    expect(getFavoritesForUser).not.toHaveBeenCalled();
  });

  it('returns a visible error when the favorites API fails', async () => {
    vi.mocked(getFavoritesForUser).mockRejectedValue(new Error('API unavailable'));
    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    await expect(
      toggleFavoriteAction({
        recipeId: favorite.recipeId,
        recipeImage: favorite.recipeImage,
        recipeName: favorite.recipeName,
      }),
    ).resolves.toMatchObject({ status: 'error' });
  });
});
