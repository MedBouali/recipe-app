import { describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { signOut } from 'next-auth/react';

import { Header } from './Header';

vi.mock('next/image', () => ({
  default: ({ src }: { src: string }) => <span data-testid="user-avatar" data-src={src} />,
}));

const mockPathname = vi.fn();

function openUserMenu() {
  const disclosure = screen.getByLabelText('User menu').closest('details');

  if (!disclosure) {
    throw new Error('User menu trigger must be inside a details element');
  }

  act(() => {
    disclosure.open = true;
  });
}

vi.mock('next/navigation', () => ({
  usePathname: () => mockPathname(),
}));

vi.mock('next-auth/react', () => ({
  signOut: vi.fn(),
}));

describe('Header', () => {
  it('renders the Savorly logo', () => {
    mockPathname.mockReturnValue('/');

    render(<Header user={null} />);

    expect(screen.getByRole('link', { name: 'Savorly home' })).toHaveAttribute('href', '/');
  });

  it('renders the main navigation', () => {
    mockPathname.mockReturnValue('/');

    render(<Header user={null} />);

    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Explore')).toBeInTheDocument();
    expect(screen.getByText('My Cookbook')).toBeInTheDocument();
  });

  it('marks the current route as active', () => {
    mockPathname.mockReturnValue('/explore');

    render(<Header user={null} />);

    expect(screen.getByText('Explore')).toHaveAttribute('aria-current', 'page');
  });

  it('marks Home as active on the homepage', () => {
    mockPathname.mockReturnValue('/');

    render(<Header user={null} />);

    expect(screen.getByText('Home')).toHaveAttribute('aria-current', 'page');
  });

  it('renders the search and favorites links', () => {
    mockPathname.mockReturnValue('/');

    render(<Header user={null} />);

    expect(screen.getByRole('link', { name: 'Search recipes' })).toHaveAttribute(
      'href',
      '/explore',
    );

    expect(screen.getByRole('link', { name: 'My favorites' })).toHaveAttribute(
      'href',
      '/favorites',
    );
  });

  it('links to the profile from the user menu', () => {
    mockPathname.mockReturnValue('/');

    render(<Header user={{ name: 'Test User' }} />);

    openUserMenu();

    expect(screen.getByRole('link', { name: 'View profile' })).toHaveAttribute(
      'href',
      '/profile',
    );
  });

  it('shows only the user avatar until the user menu is opened', async () => {
    mockPathname.mockReturnValue('/');

    render(
      <Header
        user={{
          name: 'Test User',
          email: 'test@example.com',
          image: 'https://example.com/avatar.png',
        }}
      />,
    );

    const userMenu = screen.getByLabelText('User menu').closest('details');

    expect(userMenu).not.toBeNull();
    expect(userMenu).not.toHaveAttribute('open');

    openUserMenu();

    expect(screen.getByText('Test User')).toBeInTheDocument();
    expect(screen.getByTestId('user-avatar')).toHaveAttribute(
      'data-src',
      'https://example.com/avatar.png',
    );
    expect(screen.getByRole('button', { name: 'Log out' })).toBeInTheDocument();
  });

  it('falls back to the default icon when the user image URL is invalid', () => {
    mockPathname.mockReturnValue('/');

    render(
      <Header
        user={{
          name: 'Test User',
          image: 'Admoneo nam unde carbo.',
        }}
      />,
    );

    expect(screen.queryByTestId('user-avatar')).not.toBeInTheDocument();
  });

  it('signs out when the user selects Log out', async () => {
    mockPathname.mockReturnValue('/');

    render(<Header user={{ name: 'Test User' }} />);

    openUserMenu();
    await userEvent.click(screen.getByRole('button', { name: 'Log out' }));

    expect(signOut).toHaveBeenCalledWith({ redirectTo: '/' });
  });

  it('links unauthenticated visitors to the login page', () => {
    mockPathname.mockReturnValue('/');

    render(<Header user={null} />);

    expect(screen.getByRole('link', { name: 'Login' })).toHaveAttribute('href', '/login');
  });
});
