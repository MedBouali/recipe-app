import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

import { Hero } from './Hero';

describe('Hero', () => {
  it('renders the main heading', () => {
    render(<Hero />);

    expect(
      screen.getByRole('heading', {
        name: /cooking made deliciously simple/i,
      }),
    ).toBeInTheDocument();
  });

  it('renders the recipe search form', () => {
    render(<Hero />);

    expect(screen.getByRole('search')).toHaveAttribute('action', '/explore');

    expect(screen.getByRole('search')).toHaveAttribute('method', 'GET');

    expect(screen.getByRole('searchbox', { name: 'Search recipes' })).toHaveAttribute(
      'name',
      'search',
    );
  });

  it('renders popular category links', () => {
    render(<Hero />);

    expect(screen.getByRole('link', { name: 'Chicken' })).toHaveAttribute(
      'href',
      '/explore?category=Chicken',
    );
  });
});
