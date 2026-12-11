import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getRandomMealAction } from './actions';
import { getRandomMeal } from '@/lib/api/mealdb';
import type { Meal } from '@/types/meal';

vi.mock('@/lib/api/mealdb', () => ({
  getRandomMeal: vi.fn(),
}));

const meal: Meal = {
  idMeal: '52772',
  strMeal: 'Teriyaki Chicken Casserole',
  strMealThumb: 'https://example.com/meal.jpg',
  strCategory: 'Chicken',
  strArea: 'Japanese',
  strInstructions: 'A delicious chicken recipe.',
  strTags: null,
  strYoutube: null,
};

describe('getRandomMealAction', () => {
  beforeEach(() => {
    vi.mocked(getRandomMeal).mockReset();
  });

  it('returns only the recipe details required by the client', async () => {
    vi.mocked(getRandomMeal).mockResolvedValue(meal);

    await expect(getRandomMealAction()).resolves.toEqual({
      status: 'success',
      meal: {
        idMeal: meal.idMeal,
        strMeal: meal.strMeal,
        strMealThumb: meal.strMealThumb,
        strCategory: meal.strCategory,
      },
    });
  });

  it('reports an empty result when no meal is available', async () => {
    vi.mocked(getRandomMeal).mockResolvedValue(null);

    await expect(getRandomMealAction()).resolves.toEqual({ status: 'empty' });
  });

  it('reports API failures without exposing implementation details', async () => {
    vi.mocked(getRandomMeal).mockRejectedValue(new Error('API unavailable'));
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    await expect(getRandomMealAction()).resolves.toEqual({ status: 'error' });
    expect(errorSpy).toHaveBeenCalledOnce();
    errorSpy.mockRestore();
  });
});
