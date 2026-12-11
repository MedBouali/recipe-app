import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getFavoritesForUser } from '@/lib/api/mockapi';
import { requireAuth } from '@/lib/auth/require-auth';
import type { Favorite } from '@/types/favorite';
import FavoritesPage from './page';

vi.mock('next/link', () => ({
  default: ({
    children,
    href,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock('@/lib/api/mockapi', () => ({
  getFavoritesForUser: vi.fn(),
}));

vi.mock('@/lib/auth/require-auth', () => ({
  requireAuth: vi.fn(),
}));

vi.mock('@/features/favorites/actions', () => ({
  toggleFavoriteAction: vi.fn(),
}));

const favorite: Favorite = {
  recipeId: '52772',
  recipeImage: 'https://example.com/recipe.jpg',
  recipeName: 'Teriyaki Chicken',
  userId: 'user-1',
  id: 'favorite-1',
  createdAt: '2026-12-09T11:32:36.637Z',
  updatedAt: '2026-12-09T11:32:36.637Z',
};

describe('FavoritesPage', () => {
  beforeEach(() => {
    vi.mocked(requireAuth).mockReset();
    vi.mocked(getFavoritesForUser).mockReset();
    vi.mocked(requireAuth).mockResolvedValue({
      user: { id: 'user-1' },
      expires: '2026-12-10T00:00:00.000Z',
    });
  });

  it('loads the signed-in user favorites and renders them', async () => {
    vi.mocked(getFavoritesForUser).mockResolvedValue([favorite]);

    render(await FavoritesPage());

    expect(getFavoritesForUser).toHaveBeenCalledWith('user-1');
    expect(screen.getByRole('heading', { name: 'My Cookbook' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: favorite.recipeName })).toBeInTheDocument();
  });

  it('shows a friendly message when the favorites request fails', async () => {
    vi.mocked(getFavoritesForUser).mockRejectedValue(new Error('API unavailable'));
    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    render(await FavoritesPage());

    expect(screen.getByRole('alert')).toHaveTextContent(/couldn't load your cookbook/i);
  });

  it('does not request favorites when authentication redirects', async () => {
    vi.mocked(requireAuth).mockRejectedValue(new Error('redirect'));

    await expect(FavoritesPage()).rejects.toThrow('redirect');
    expect(getFavoritesForUser).not.toHaveBeenCalled();
  });
});
