import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

import { FeaturedRecipe } from './FeaturedRecipe';
import type { Meal } from '@/types/meal';

const mockMeal: Meal = {
  idMeal: '52772',
  strMeal: 'Teriyaki Chicken Casserole',
  strMealThumb: 'https://example.com/meal.jpg',
  strCategory: 'Chicken',
  strArea: 'Japanese',
  strInstructions: 'A delicious chicken recipe.',
  strTags: null,
  strYoutube: null,
};

describe('FeaturedRecipe', () => {
  it('renders the featured recipe information', () => {
    render(<FeaturedRecipe meal={mockMeal} />);

    expect(
      screen.getByRole('heading', {
        name: 'Teriyaki Chicken Casserole',
      }),
    ).toBeInTheDocument();

    expect(screen.getByText('Chicken')).toBeInTheDocument();
    expect(screen.getByText('Japanese')).toBeInTheDocument();
  });

  it('links to the recipe details page', () => {
    render(<FeaturedRecipe meal={mockMeal} />);

    expect(screen.getByRole('link', { name: /view recipe/i })).toHaveAttribute(
      'href',
      '/recipes/52772',
    );
  });

  it('eagerly loads the featured image', () => {
    render(<FeaturedRecipe meal={mockMeal} />);

    expect(screen.getByRole('img', { name: mockMeal.strMeal })).toHaveAttribute('loading', 'eager');
  });

  it('renders nothing when there is no featured recipe', () => {
    const { container } = render(<FeaturedRecipe meal={null} />);

    expect(container).toBeEmptyDOMElement();
  });
});
