import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { FavoritesContent } from './FavoritesContent';
import type { Favorite } from '@/types/favorite';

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

vi.mock('@/features/favorites/components/FavoriteRecipeCard', () => ({
  FavoriteRecipeCard: ({ favorite }: { favorite: Favorite }) => (
    <article>
      <a href={`/recipes/${favorite.recipeId}`}>{favorite.recipeName}</a>
      <button type="button" aria-label={`Remove ${favorite.recipeName} from favorites`}>
        Remove
      </button>
    </article>
  ),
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

describe('FavoritesContent', () => {
  it('renders the cookbook empty state with a link to explore', () => {
    render(<FavoritesContent favorites={[]} />);

    expect(screen.getByRole('heading', { name: 'My Cookbook' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Your cookbook is empty' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /explore recipes/i })).toHaveAttribute(
      'href',
      '/explore',
    );
    expect(screen.getByText(/save the ones you love/i)).toBeInTheDocument();
  });

  it('renders saved recipes with accessible remove actions and responsive columns', () => {
    const { container } = render(<FavoritesContent favorites={[favorite]} />);

    expect(screen.getByRole('link', { name: 'Teriyaki Chicken' })).toHaveAttribute(
      'href',
      '/recipes/52772',
    );
    expect(
      screen.getByRole('button', { name: 'Remove Teriyaki Chicken from favorites' }),
    ).toBeInTheDocument();
    expect(container.querySelector('.sm\\:grid-cols-2')).toBeInTheDocument();
  });

  it('renders a friendly error when favorites could not be loaded', () => {
    render(<FavoritesContent favorites={null} />);

    expect(screen.getByRole('alert')).toHaveTextContent(/couldn't load your cookbook/i);
    expect(screen.getByText(/please try again in a moment/i)).toBeInTheDocument();
  });
});
