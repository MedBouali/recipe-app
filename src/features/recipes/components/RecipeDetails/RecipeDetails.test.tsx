import { render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { Meal } from '@/types/meal';
import { RecipeDetails } from './RecipeDetails';

vi.mock('@/features/favorites/actions', () => ({
  toggleFavoriteAction: vi.fn(),
}));

const meal = {
  idMeal: '52772',
  strMeal: 'Teriyaki Chicken Casserole',
  strMealThumb: 'https://example.com/teriyaki.jpg',
  strCategory: 'Chicken',
  strArea: 'Japanese',
  strInstructions: 'Prepare the chicken.\nCook the chicken.',
  strTags: 'Easy,Dinner',
  strYoutube: 'https://www.youtube.com/watch?v=example',
  strIngredient1: 'Chicken',
  strIngredient2: 'Soy Sauce',
  strIngredient3: '',
  strMeasure1: '500g',
  strMeasure2: '2 tbsp',
  strMeasure3: '',
} as Meal;

describe('RecipeDetails', () => {
  it('renders the recipe name and information', () => {
    render(<RecipeDetails meal={meal} />);

    expect(screen.getByRole('heading', { name: meal.strMeal })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: `Add ${meal.strMeal} to favorites` }),
    ).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByAltText(meal.strMeal)).toBeInTheDocument();

    expect(screen.getAllByText('Chicken')).toHaveLength(2);
    expect(screen.getByText('Japanese')).toBeInTheDocument();
    expect(screen.getByText('Easy')).toBeInTheDocument();
    expect(screen.getByText('Dinner')).toBeInTheDocument();
  });

  it('renders the favorite state on the recipe details page', () => {
    render(<RecipeDetails meal={meal} isFavorite />);

    expect(
      screen.getByRole('button', { name: `Remove ${meal.strMeal} from favorites` }),
    ).toHaveAttribute('aria-pressed', 'true');
  });

  it('renders ingredients with their measurements', () => {
    render(<RecipeDetails meal={meal} />);

    expect(screen.getByText('Soy Sauce')).toBeInTheDocument();
    expect(screen.getByText('500g')).toBeInTheDocument();
    expect(screen.getByText('2 tbsp')).toBeInTheDocument();
  });

  it('does not render empty ingredients', () => {
    render(<RecipeDetails meal={meal} />);

    expect(screen.queryByText('As needed')).not.toBeInTheDocument();
    expect(
      within(screen.getByRole('list', { name: 'Ingredients' })).getAllByRole('listitem'),
    ).toHaveLength(2);
  });

  it('renders the cooking instructions', () => {
    render(<RecipeDetails meal={meal} />);

    expect(screen.getByText(/prepare the chicken/i)).toBeInTheDocument();
    expect(screen.getByText(/cook the chicken/i)).toBeInTheDocument();
  });

  it('provides a link back to Explore', () => {
    render(<RecipeDetails meal={meal} />);

    expect(screen.getByRole('link', { name: /back to explore/i })).toHaveAttribute(
      'href',
      '/explore',
    );
  });

  it('renders a YouTube link when available', () => {
    render(<RecipeDetails meal={meal} />);

    expect(screen.getByRole('link', { name: /watch the cooking tutorial/i })).toHaveAttribute(
      'href',
      meal.strYoutube,
    );
  });

  it('does not render a YouTube link when unavailable', () => {
    render(<RecipeDetails meal={{ ...meal, strYoutube: null }} />);

    expect(
      screen.queryByRole('link', { name: /watch the cooking tutorial/i }),
    ).not.toBeInTheDocument();
  });
});
