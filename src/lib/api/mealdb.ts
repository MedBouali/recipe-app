import type { Meal, MealArea, MealCategory, MealIngredient, MealSummary } from '@/types/meal';

const API_BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

interface MealsResponse<T> {
  meals: T[] | null;
}

interface CategoriesResponse {
  categories: MealCategory[];
}

async function fetchMeals<T>(
  url: string,
  options: RequestInit = { next: { revalidate: 3600 } },
): Promise<T[]> {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`TheMealDB request failed: ${response.status}`);
  }

  const data: MealsResponse<T> = await response.json();

  return data.meals ?? [];
}

export async function getCategories(): Promise<MealCategory[]> {
  const response = await fetch(`${API_BASE_URL}/categories.php`, {
    next: { revalidate: 86400 },
  });

  if (!response.ok) {
    throw new Error(`TheMealDB request failed: ${response.status}`);
  }

  const data: CategoriesResponse = await response.json();

  return data.categories ?? [];
}

export async function getAreas(): Promise<MealArea[]> {
  return fetchMeals<MealArea>(`${API_BASE_URL}/list.php?a=list`);
}

export async function getIngredients(): Promise<MealIngredient[]> {
  return fetchMeals<MealIngredient>(`${API_BASE_URL}/list.php?i=list`);
}

export async function getRandomMeal(): Promise<Meal | null> {
  const meals = await fetchMeals<Meal>(`${API_BASE_URL}/random.php`, { cache: 'no-store' });
  return meals[0] ?? null;
}

export async function getMealsByCategory(category: string): Promise<MealSummary[]> {
  const params = new URLSearchParams({ c: category });

  return fetchMeals<MealSummary>(`${API_BASE_URL}/filter.php?${params.toString()}`);
}

export async function getMealsByArea(area: string): Promise<MealSummary[]> {
  const params = new URLSearchParams({ a: area });

  return fetchMeals<MealSummary>(`${API_BASE_URL}/filter.php?${params.toString()}`);
}

export async function getMealsByIngredient(ingredient: string): Promise<MealSummary[]> {
  const params = new URLSearchParams({ i: ingredient });

  return fetchMeals<MealSummary>(`${API_BASE_URL}/filter.php?${params.toString()}`);
}

export async function searchMeals(query: string): Promise<MealSummary[]> {
  const params = new URLSearchParams({ s: query });

  return fetchMeals<MealSummary>(`${API_BASE_URL}/search.php?${params.toString()}`);
}

export async function getMealById(id: string): Promise<Meal | null> {
  const params = new URLSearchParams({ i: id });
  const meals = await fetchMeals<Meal>(`${API_BASE_URL}/lookup.php?${params.toString()}`);

  return meals[0] ?? null;
}
