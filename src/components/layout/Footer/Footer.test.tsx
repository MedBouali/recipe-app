import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

import { Footer } from './Footer';

describe('Footer', () => {
  it('renders the Savorly branding', () => {
    render(<Footer />);

    expect(screen.getByRole('link', { name: 'Savorly home' })).toHaveAttribute('href', '/');
  });

  it('renders quick navigation links', () => {
    render(<Footer />);

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');

    expect(screen.getByRole('link', { name: 'Explore recipes' })).toHaveAttribute(
      'href',
      '/explore',
    );

    expect(screen.getByRole('link', { name: 'My cookbook' })).toHaveAttribute('href', '/favorites');
  });

  it('renders recipe categories', () => {
    render(<Footer />);

    expect(screen.getByRole('link', { name: 'Chicken' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Seafood' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Dessert' })).toBeInTheDocument();
  });

  it('renders the Instagram link', () => {
    render(<Footer />);

    expect(screen.getByRole('link', { name: 'Instagram' })).toHaveAttribute('target', '_blank');
  });
});
