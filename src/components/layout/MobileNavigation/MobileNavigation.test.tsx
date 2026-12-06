import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

import { MobileNavigation } from './MobileNavigation';

const mockPathname = vi.fn();

vi.mock('next/navigation', () => ({
  usePathname: () => mockPathname(),
}));

describe('MobileNavigation', () => {
  beforeEach(() => {
    mockPathname.mockReturnValue('/');
  });

  it('renders all navigation links', () => {
    render(<MobileNavigation />);

    expect(
      screen.getByRole('navigation', {
        name: 'Mobile navigation',
      }),
    ).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute('href', '/');

    expect(screen.getByRole('link', { name: /explore/i })).toHaveAttribute('href', '/explore');

    expect(screen.getByRole('link', { name: /my cookbook/i })).toHaveAttribute(
      'href',
      '/favorites',
    );
  });

  it('marks Home as active on the homepage', () => {
    mockPathname.mockReturnValue('/');

    render(<MobileNavigation />);

    expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute('aria-current', 'page');
  });

  it('marks Explore as active on the explore page', () => {
    mockPathname.mockReturnValue('/explore');

    render(<MobileNavigation />);

    expect(screen.getByRole('link', { name: /explore/i })).toHaveAttribute('aria-current', 'page');
  });

  it('marks My Cookbook as active on recipe favorites routes', () => {
    mockPathname.mockReturnValue('/favorites');

    render(<MobileNavigation />);

    expect(screen.getByRole('link', { name: /my cookbook/i })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('marks My Cookbook as active on nested recipe routes', () => {
    mockPathname.mockReturnValue('/favorites/collections');

    render(<MobileNavigation />);

    expect(screen.getByRole('link', { name: /my cookbook/i })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });
});
