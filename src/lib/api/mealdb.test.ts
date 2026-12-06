import { afterEach, describe, expect, it, vi } from 'vitest';

import { getCategories, getRandomMeal, getMealsByCategory, searchMeals } from './mealdb';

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
      expect.any(Object),
    );
  });

  it('returns an empty array when a search has no results', async () => {
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockResolvedValue(mockResponse({ meals: null }));

    const meals = await searchMeals('no matching recipe');

    expect(meals).toEqual([]);
  });

  it('encodes category and search query parameters', async () => {
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockResolvedValue(mockResponse({ meals: [] }));

    await getMealsByCategory('Seafood & Fish');

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('c=Seafood+%26+Fish'),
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
