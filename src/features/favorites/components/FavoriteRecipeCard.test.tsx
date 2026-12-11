import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { toggleFavoriteAction } from '@/features/favorites/actions';
import type { Favorite } from '@/types/favorite';
import { FavoriteRecipeCard } from './FavoriteRecipeCard';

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

describe('FavoriteRecipeCard', () => {
  beforeEach(() => {
    vi.mocked(toggleFavoriteAction).mockReset();
  });

  it('renders the recipe card link, image, and an accessible remove action', () => {
    render(<FavoriteRecipeCard favorite={favorite} />);

    expect(
      screen.getByRole('link', { name: 'View recipe: Teriyaki Chicken' }),
    ).toHaveAttribute('href', '/recipes/52772');
    expect(screen.getByAltText('Teriyaki Chicken')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Remove Teriyaki Chicken from favorites' }),
    ).toBeInTheDocument();
  });

  it('calls the server action to remove a favorite', async () => {
    const user = userEvent.setup();
    vi.mocked(toggleFavoriteAction).mockResolvedValue({
      status: 'success',
      isFavorite: false,
      message: 'Removed from your cookbook.',
    });

    render(<FavoriteRecipeCard favorite={favorite} />);
    await user.click(screen.getByRole('button', { name: 'Remove Teriyaki Chicken from favorites' }));

    expect(toggleFavoriteAction).toHaveBeenCalledWith({
      recipeId: favorite.recipeId,
      recipeImage: favorite.recipeImage,
      recipeName: favorite.recipeName,
    });
  });

  it('announces an error when removal fails', async () => {
    const user = userEvent.setup();
    vi.mocked(toggleFavoriteAction).mockResolvedValue({
      status: 'error',
      message: 'Please try again.',
    });

    render(<FavoriteRecipeCard favorite={favorite} />);
    await user.click(screen.getByRole('button', { name: 'Remove Teriyaki Chicken from favorites' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Please try again.');
  });
});
