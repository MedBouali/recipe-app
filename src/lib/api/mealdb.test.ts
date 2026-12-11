import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  getAreas,
  getCategories,
  getIngredients,
  getMealsByArea,
  getMealsByCategory,
  getMealsByIngredient,
  getRandomMeal,
  searchMeals,
  getMealById,
} from './mealdb';

const mockFetch = vi.fn();

function mockResponse(data: unknown, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: vi.fn().mockResolvedValue(data),
  };
}

describe('TheMealDB API', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    mockFetch.mockReset();
  });

  it('fetches recipe categories', async () => {
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockResolvedValue(
      mockResponse({
        categories: [
          {
            idCategory: '1',
            strCategory: 'Beef',
            strCategoryThumb: 'https://example.com/beef.jpg',
            strCategoryDescription: 'Beef recipes',
          },
        ],
      }),
    );

    const categories = await getCategories();

    expect(categories).toHaveLength(1);
    expect(categories[0].strCategory).toBe('Beef');
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/categories.php'),
      expect.any(Object),
    );
  });

  it('fetches available cuisine areas', async () => {
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockResolvedValue(
      mockResponse({
        meals: [{ strArea: 'Italian' }, { strArea: 'Japanese' }],
      }),
    );

    const areas = await getAreas();

    expect(areas).toEqual([{ strArea: 'Italian' }, { strArea: 'Japanese' }]);
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/list.php?a=list'),
      expect.any(Object),
    );
  });

  it('fetches available ingredients', async () => {
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockResolvedValue(
      mockResponse({
        meals: [{ strIngredient: 'Chicken' }, { strIngredient: 'Salmon' }],
      }),
    );

    const ingredients = await getIngredients();

    expect(ingredients).toEqual([{ strIngredient: 'Chicken' }, { strIngredient: 'Salmon' }]);
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/list.php?i=list'),
      expect.any(Object),
    );
  });

  it('returns meals filtered by cuisine area', async () => {
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockResolvedValue(mockResponse({ meals: [] }));

    await getMealsByArea('Italian');

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('filter.php?a=Italian'),
      expect.any(Object),
    );
  });

  it('returns meals filtered by main ingredient', async () => {
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockResolvedValue(mockResponse({ meals: [] }));

    await getMealsByIngredient('Chicken');

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('filter.php?i=Chicken'),
      expect.any(Object),
    );
  });

  it('returns a random meal', async () => {
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockResolvedValue(
      mockResponse({
        meals: [
          {
            idMeal: '52772',
            strMeal: 'Teriyaki Chicken Casserole',
            strMealThumb: 'https://example.com/meal.jpg',
          },
        ],
      }),
    );

    const meal = await getRandomMeal();

    expect(meal?.idMeal).toBe('52772');
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/random.php'),
      { cache: 'no-store' },
    );
  });

  it('returns an empty array when a search has no results', async () => {
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockResolvedValue(mockResponse({ meals: null }));

    const meals = await searchMeals('no matching recipe');

    expect(meals).toEqual([]);
  });

  it('encodes category, area, ingredient, and search parameters', async () => {
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockResolvedValue(mockResponse({ meals: [] }));

    await getMealsByCategory('Seafood & Fish');

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('c=Seafood+%26+Fish'),
      expect.any(Object),
    );

    await getMealsByArea('South East Asian');

    expect(mockFetch).toHaveBeenLastCalledWith(
      expect.stringContaining('a=South+East+Asian'),
      expect.any(Object),
    );

    await getMealsByIngredient('Chicken Breast');

    expect(mockFetch).toHaveBeenLastCalledWith(
      expect.stringContaining('i=Chicken+Breast'),
      expect.any(Object),
    );

    await searchMeals('chicken curry');

    expect(mockFetch).toHaveBeenLastCalledWith(
      expect.stringContaining('s=chicken+curry'),
      expect.any(Object),
    );
  });

  it('throws when the API responds with an error', async () => {
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockResolvedValue(mockResponse({}, 500));

    await expect(searchMeals('chicken')).rejects.toThrow('TheMealDB request failed: 500');
  });
});

describe('getMealById', () => {
  it('fetches a recipe by ID', async () => {
    const meal = {
      idMeal: '52772',
      strMeal: 'Teriyaki Chicken Casserole',
      strMealThumb: 'https://example.com/meal.jpg',
      strCategory: 'Chicken',
      strArea: 'Japanese',
      strInstructions: 'Cook the chicken.',
      strTags: null,
      strYoutube: null,
    };

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ meals: [meal] }),
      }),
    );

    await expect(getMealById('52772')).resolves.toEqual(meal);

    expect(fetch).toHaveBeenCalledWith(
      'https://www.themealdb.com/api/json/v1/1/lookup.php?i=52772',
      { next: { revalidate: 3600 } },
    );
  });

  it('returns null when the recipe does not exist', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ meals: null }),
      }),
    );

    await expect(getMealById('invalid')).resolves.toBeNull();
  });

  it('throws when the recipe lookup request fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 503,
      }),
    );

    await expect(getMealById('52772')).rejects.toThrow('TheMealDB request failed: 503');
  });
});
