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
});
