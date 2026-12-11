import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { RecipeCard } from './RecipeCard';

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

const meal = {
  idMeal: '52772',
  strMeal: 'Teriyaki Chicken Casserole',
  strMealThumb: 'https://example.com/teriyaki.jpg',
};

describe('RecipeCard', () => {
  it('renders the recipe name', () => {
    render(<RecipeCard meal={meal} />);

    expect(screen.getByRole('heading', { name: meal.strMeal })).toBeInTheDocument();
  });

  it('links to the correct recipe page', () => {
    render(<RecipeCard meal={meal} />);

    expect(
      screen.getByRole('link', {
        name: `View recipe: ${meal.strMeal}`,
      }),
    ).toHaveAttribute('href', `/recipes/${meal.idMeal}`);
  });

  it('renders the recipe image with descriptive alt text', () => {
    render(<RecipeCard meal={meal} />);

    expect(screen.getByAltText(meal.strMeal)).toBeInTheDocument();
  });

  it('renders the add-to-favorites control and supports an existing favorite', () => {
    const { unmount } = render(<RecipeCard meal={meal} />);

    expect(
      screen.getByRole('button', { name: `Add ${meal.strMeal} to favorites` }),
    ).toHaveAttribute('aria-pressed', 'false');

    unmount();
    render(<RecipeCard meal={meal} isFavorite />);

    expect(
      screen.getByRole('button', { name: `Remove ${meal.strMeal} from favorites` }),
    ).toHaveAttribute('aria-pressed', 'true');
  });

  it('supports list layout', () => {
    const { container } = render(<RecipeCard meal={meal} layout="list" />);

    expect(container.querySelector('article')).toBeInTheDocument();
    expect(
      screen.getByRole('link', {
        name: `View recipe: ${meal.strMeal}`,
      }),
    ).toBeInTheDocument();
  });
});
