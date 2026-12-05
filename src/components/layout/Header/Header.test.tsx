import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

import { Header } from './Header';

const mockPathname = vi.fn();

vi.mock('next/navigation', () => ({
  usePathname: () => mockPathname(),
}));

describe('Header', () => {
  it('renders the Savorly logo', () => {
    mockPathname.mockReturnValue('/');

    render(<Header />);

    expect(screen.getByRole('link', { name: 'Savorly home' })).toHaveAttribute('href', '/');
  });

  it('renders the main navigation', () => {
    mockPathname.mockReturnValue('/');

    render(<Header />);

    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Explore')).toBeInTheDocument();
    expect(screen.getByText('My Cookbook')).toBeInTheDocument();
  });

  it('marks the current route as active', () => {
    mockPathname.mockReturnValue('/explore');

    render(<Header />);

    expect(screen.getByText('Explore')).toHaveAttribute('aria-current', 'page');
  });

  it('marks Home as active on the homepage', () => {
    mockPathname.mockReturnValue('/');

    render(<Header />);

    expect(screen.getByText('Home')).toHaveAttribute('aria-current', 'page');
  });

  it('renders the search and favorites links', () => {
    mockPathname.mockReturnValue('/');

    render(<Header />);

    expect(screen.getByRole('link', { name: 'Search recipes' })).toHaveAttribute(
      'href',
      '/explore',
    );

    expect(screen.getByRole('link', { name: 'My favorites' })).toHaveAttribute(
      'href',
      '/favorites',
    );
  });
});
