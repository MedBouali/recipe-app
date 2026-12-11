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

  it('welcomes the signed-in user by name', () => {
    render(<Hero userName="Test Cook" />);

    expect(screen.getByText('✨ Welcome back, Test Cook!')).toBeInTheDocument();
  });

  it('keeps the generic welcome message when no user is signed in', () => {
    render(<Hero />);

    expect(screen.getByText('✨ Discover your next favorite meal')).toBeInTheDocument();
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
