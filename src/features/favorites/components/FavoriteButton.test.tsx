import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { toggleFavoriteAction, type ToggleFavoriteResult } from '@/features/favorites/actions';
import { FavoriteButton } from './FavoriteButton';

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

const recipe = {
  recipeId: '52772',
  recipeImage: 'https://example.com/recipe.jpg',
  recipeName: 'Teriyaki Chicken',
};

describe('FavoriteButton', () => {
  beforeEach(() => {
    vi.mocked(toggleFavoriteAction).mockReset();
  });

  it('adds a recipe and displays the saved state and success feedback', async () => {
    const user = userEvent.setup();
    vi.mocked(toggleFavoriteAction).mockResolvedValue({
      status: 'success',
      isFavorite: true,
      message: 'Added to your cookbook.',
    });

    render(<FavoriteButton recipe={recipe} initialIsFavorite={false} />);
    await user.click(screen.getByRole('button', { name: 'Add Teriyaki Chicken to favorites' }));

    expect(toggleFavoriteAction).toHaveBeenCalledWith(recipe);
    expect(
      await screen.findByRole('button', { name: 'Remove Teriyaki Chicken from favorites' }),
    ).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('status')).toHaveTextContent('Added to your cookbook.');
  });

  it('removes a saved recipe', async () => {
    const user = userEvent.setup();
    vi.mocked(toggleFavoriteAction).mockResolvedValue({
      status: 'success',
      isFavorite: false,
      message: 'Removed from your cookbook.',
    });

    render(<FavoriteButton recipe={recipe} initialIsFavorite />);
    await user.click(screen.getByRole('button', { name: 'Remove Teriyaki Chicken from favorites' }));

    expect(
      await screen.findByRole('button', { name: 'Add Teriyaki Chicken to favorites' }),
    ).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('status')).toHaveTextContent('Removed from your cookbook.');
  });

  it('shows a loading state while the server action is pending', async () => {
    const user = userEvent.setup();
    let resolveAction: (result: ToggleFavoriteResult) => void = () => {};
    vi.mocked(toggleFavoriteAction).mockReturnValue(
      new Promise((resolve) => {
        resolveAction = resolve;
      }),
    );

    render(<FavoriteButton recipe={recipe} initialIsFavorite={false} />);
    await user.click(screen.getByRole('button', { name: 'Add Teriyaki Chicken to favorites' }));

    expect(screen.getByRole('button', { name: 'Add Teriyaki Chicken to favorites' })).toBeDisabled();
    expect(screen.getByRole('button')).toHaveTextContent('Saving...');

    await act(async () => {
      resolveAction({
        status: 'success',
        isFavorite: true,
        message: 'Added to your cookbook.',
      });
    });
  });

  it('offers a sign-in link to unauthenticated visitors', async () => {
    const user = userEvent.setup();
    vi.mocked(toggleFavoriteAction).mockResolvedValue({ status: 'unauthenticated' });

    render(<FavoriteButton recipe={recipe} initialIsFavorite={false} />);
    await user.click(screen.getByRole('button', { name: 'Add Teriyaki Chicken to favorites' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Sign in to add recipes to your cookbook.',
    );
    expect(screen.getByRole('link', { name: 'Sign in' })).toHaveAttribute('href', '/login');
  });

  it('shows API errors to the user', async () => {
    const user = userEvent.setup();
    vi.mocked(toggleFavoriteAction).mockResolvedValue({
      status: 'error',
      message: 'We could not update your cookbook. Please try again.',
    });

    render(<FavoriteButton recipe={recipe} initialIsFavorite={false} />);
    await user.click(screen.getByRole('button', { name: 'Add Teriyaki Chicken to favorites' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/could not update your cookbook/i);
  });
});
