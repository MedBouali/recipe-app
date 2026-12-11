import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { RecipeGrid } from './RecipeGrid';

vi.mock('@/features/favorites/actions', () => ({
  toggleFavoriteAction: vi.fn(),
}));

const meals = [
  {
    idMeal: '52772',
    strMeal: 'Teriyaki Chicken',
    strMealThumb: 'https://example.com/teriyaki.jpg',
  },
  {
    idMeal: '52773',
    strMeal: 'Chicken Alfredo',
    strMealThumb: 'https://example.com/alfredo.jpg',
  },
  {
    idMeal: '52774',
    strMeal: 'Beef Curry',
    strMealThumb: 'https://example.com/beef.jpg',
  },
];

describe('RecipeGrid', () => {
  it('renders a card for each recipe', () => {
    render(<RecipeGrid meals={meals} />);

    expect(screen.getByRole('heading', { name: 'Teriyaki Chicken' })).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Chicken Alfredo' })).toBeInTheDocument();
  });

  it('renders the empty state when there are no recipes', () => {
    render(<RecipeGrid meals={[]} />);

    expect(screen.getByText('No recipes found')).toBeInTheDocument();
    expect(screen.getByText(/try another search/i)).toBeInTheDocument();
  });

  it('sorts recipes alphabetically by default', () => {
    render(<RecipeGrid meals={meals} />);

    const headings = screen.getAllByRole('heading', { level: 2 });

    expect(headings.map((heading) => heading.textContent)).toEqual([
      'Beef Curry',
      'Chicken Alfredo',
      'Teriyaki Chicken',
    ]);
  });

  it('sorts recipes in reverse alphabetical order', () => {
    render(<RecipeGrid meals={meals} />);

    fireEvent.change(screen.getByLabelText('Sort by'), {
      target: { value: 'desc' },
    });

    const headings = screen.getAllByRole('heading', { level: 2 });

    expect(headings.map((heading) => heading.textContent)).toEqual([
      'Teriyaki Chicken',
      'Chicken Alfredo',
      'Beef Curry',
    ]);
  });

  it('switches to list layout', () => {
    render(<RecipeGrid meals={meals} />);

    fireEvent.click(screen.getByRole('button', { name: 'List view' }));

    expect(screen.getByRole('button', { name: 'List view' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('switches back to grid layout', () => {
    render(<RecipeGrid meals={meals} />);

    fireEvent.click(screen.getByRole('button', { name: 'List view' }));
    fireEvent.click(screen.getByRole('button', { name: 'Grid view' }));

    expect(screen.getByRole('button', { name: 'Grid view' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });
});
