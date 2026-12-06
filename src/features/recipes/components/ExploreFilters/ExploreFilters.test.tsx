import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ExploreFilters } from './ExploreFilters';

vi.mock('next/link', () => ({
  default: ({
    children,
    href,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

const categories = [
  {
    idCategory: '1',
    strCategory: 'Chicken',
    strCategoryThumb: '',
    strCategoryDescription: '',
  },
  {
    idCategory: '2',
    strCategory: 'Seafood',
    strCategoryThumb: '',
    strCategoryDescription: '',
  },
];

const areas = [{ strArea: 'Italian' }, { strArea: 'Japanese' }];

const ingredients = [{ strIngredient: 'Chicken' }, { strIngredient: 'Salmon' }];

describe('ExploreFilters', () => {
  it('renders the search form and preserves the search query', () => {
    render(<ExploreFilters categories={categories} searchQuery="pasta" />);

    expect(screen.getByRole('search')).toHaveAttribute('action', '/explore');
    expect(screen.getByRole('searchbox', { name: 'Search recipes by name' })).toHaveValue('pasta');
  });

  it('renders category links', () => {
    render(<ExploreFilters categories={categories} />);

    expect(screen.getByRole('link', { name: 'Chicken' })).toHaveAttribute(
      'href',
      '/explore?category=Chicken',
    );

    expect(screen.getByRole('link', { name: 'Seafood' })).toHaveAttribute(
      'href',
      '/explore?category=Seafood',
    );
  });

  it('marks the selected category as current', () => {
    render(<ExploreFilters categories={categories} selectedCategory="Chicken" />);

    expect(screen.getByRole('link', { name: 'Chicken' })).toHaveAttribute('aria-current', 'page');
  });

  it('provides an All link when no category is selected', () => {
    render(<ExploreFilters categories={categories} />);

    expect(screen.getByRole('link', { name: 'All' })).toHaveAttribute('href', '/explore');
  });

  it('renders cuisine and ingredient dropdowns', () => {
    render(<ExploreFilters categories={categories} areas={areas} ingredients={ingredients} />);

    expect(screen.getByLabelText('Cuisine')).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Italian' })).toBeInTheDocument();

    expect(screen.getByLabelText('Main ingredient')).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Salmon' })).toBeInTheDocument();
  });

  it('renders duplicate cuisine and ingredient values only once', () => {
    render(
      <ExploreFilters
        categories={categories}
        areas={[...areas, { strArea: 'Italian' }]}
        ingredients={[...ingredients, { strIngredient: 'Chicken' }]}
      />,
    );

    expect(screen.getAllByRole('option', { name: 'Italian' })).toHaveLength(1);
    expect(screen.getAllByRole('option', { name: 'Chicken' })).toHaveLength(1);
  });

  it('preserves selected cuisine and ingredient values', () => {
    render(
      <ExploreFilters
        categories={categories}
        areas={areas}
        ingredients={ingredients}
        selectedArea="Italian"
        selectedIngredient="Salmon"
      />,
    );

    expect(screen.getByLabelText('Cuisine')).toHaveValue('Italian');
    expect(screen.getByLabelText('Main ingredient')).toHaveValue('Salmon');
  });

  it('preserves other filters when selecting a category', () => {
    render(
      <ExploreFilters
        categories={categories}
        areas={areas}
        ingredients={ingredients}
        selectedArea="Italian"
        selectedIngredient="Salmon"
        searchQuery="pasta"
      />,
    );

    const href = screen.getByRole('link', { name: 'Seafood' }).getAttribute('href') ?? '/explore';
    const params = new URL(href, 'http://localhost').searchParams;

    expect(Object.fromEntries(params)).toEqual({
      search: 'pasta',
      category: 'Seafood',
      area: 'Italian',
      ingredient: 'Salmon',
    });
  });
});
