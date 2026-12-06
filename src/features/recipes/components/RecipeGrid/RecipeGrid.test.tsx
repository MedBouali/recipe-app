import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RecipeGrid } from './RecipeGrid';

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
});
