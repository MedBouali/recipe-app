'use server';

import { getRandomMeal } from '@/lib/api/mealdb';

export interface RandomMeal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
}

export type RandomMealResult =
  | { status: 'success'; meal: RandomMeal }
  | { status: 'empty' }
  | { status: 'error' };

export async function getRandomMealAction(): Promise<RandomMealResult> {
  try {
    const meal = await getRandomMeal();

    if (!meal) {
      return { status: 'empty' };
    }

    return {
      status: 'success',
      meal: {
        idMeal: meal.idMeal,
        strMeal: meal.strMeal,
        strMealThumb: meal.strMealThumb,
        strCategory: meal.strCategory,
      },
    };
  } catch (error) {
    console.error('Failed to fetch a random meal:', error);
    return { status: 'error' };
  }
}
