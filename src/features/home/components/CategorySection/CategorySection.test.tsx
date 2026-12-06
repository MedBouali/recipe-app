import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

import { CategorySection } from './CategorySection';
import type { MealCategory } from '@/types/meal';

const mockCategories: MealCategory[] = [
  {
    idCategory: '1',
    strCategory: 'Seafood',
    strCategoryThumb: 'https://example.com/seafood.jpg',
    strCategoryDescription: 'Seafood recipes',
  },
  {
    idCategory: '2',
    strCategory: 'Chicken',
    strCategoryThumb: 'https://example.com/chicken.jpg',
    strCategoryDescription: 'Chicken recipes',
  },
  {
    idCategory: '3',
    strCategory: 'Dessert',
    strCategoryThumb: 'https://example.com/dessert.jpg',
    strCategoryDescription: 'Dessert recipes',
  },
  {
    idCategory: '4',
    strCategory: 'Pasta',
    strCategoryThumb: 'https://example.com/pasta.jpg',
    strCategoryDescription: 'Pasta recipes',
  },
  {
    idCategory: '5',
    strCategory: 'Vegetarian',
    strCategoryThumb: 'https://example.com/vegetarian.jpg',
    strCategoryDescription: 'Vegetarian recipes',
  },
  {
    idCategory: '6',
    strCategory: 'Beef',
    strCategoryThumb: 'https://example.com/beef.jpg',
    strCategoryDescription: 'Beef recipes',
  },
];

describe('CategorySection', () => {
  it('renders the five popular categories', () => {
    render(<CategorySection categories={mockCategories} />);

    for (const category of ['Seafood', 'Chicken', 'Dessert', 'Pasta', 'Vegetarian']) {
      expect(screen.getByRole('link', { name: new RegExp(category, 'i') })).toBeInTheDocument();
    }
  });

  it('does not display unrelated categories', () => {
    render(<CategorySection categories={mockCategories} />);

    expect(screen.queryByRole('link', { name: /beef/i })).not.toBeInTheDocument();
  });

  it('renders an empty state when categories are unavailable', () => {
    render(<CategorySection categories={[]} />);

    expect(screen.getByText('Categories are currently unavailable.')).toBeInTheDocument();
  });
});
