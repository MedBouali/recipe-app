import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Session } from 'next-auth';

import { signOut } from 'next-auth/react';
import { requireAuth } from '@/lib/auth/require-auth';
import ProfilePage from './page';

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

vi.mock('next/image', () => ({
  default: ({ src, alt }: { src: string; alt: string }) => (
    <span role="img" aria-label={alt} data-testid="profile-image" data-src={src} />
  ),
}));

vi.mock('next-auth/react', () => ({
  signOut: vi.fn(),
}));

vi.mock('@/lib/auth/require-auth', () => ({
  requireAuth: vi.fn(),
}));

const session: Session = {
  user: {
    id: 'user-1',
    name: 'Savorly User',
    email: 'user@example.com',
    image: 'https://example.com/avatar.png',
    provider: 'google',
  },
  expires: '2026-12-10T00:00:00.000Z',
};

describe('ProfilePage', () => {
  beforeEach(() => {
    vi.mocked(requireAuth).mockReset();
    vi.mocked(signOut).mockReset();
    vi.mocked(requireAuth).mockResolvedValue(session);
  });

  it('renders the authenticated user information', async () => {
    render(await ProfilePage());

    expect(screen.getByRole('heading', { name: 'Your profile' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Savorly User' })).toBeInTheDocument();
    expect(screen.getAllByText('user@example.com')).toHaveLength(2);
    expect(screen.getByText('Google')).toBeInTheDocument();
    expect(screen.getByTestId('profile-image')).toHaveAttribute(
      'data-src',
      'https://example.com/avatar.png',
    );
  });

  it('provides links to the cookbook, recipes, and homepage', async () => {
    render(await ProfilePage());

    expect(screen.getByRole('link', { name: 'My Cookbook' })).toHaveAttribute('href', '/favorites');
    expect(screen.getByRole('link', { name: 'Explore recipes' })).toHaveAttribute(
      'href',
      '/explore',
    );
    expect(screen.getByRole('link', { name: 'Return home' })).toHaveAttribute('href', '/');
  });

  it('signs out and redirects to the homepage', async () => {
    render(await ProfilePage());

    await userEvent.click(screen.getByRole('button', { name: 'Log out' }));

    expect(signOut).toHaveBeenCalledWith({ redirectTo: '/' });
  });

  it('renders a fallback when optional profile information is missing', async () => {
    vi.mocked(requireAuth).mockResolvedValue({
      ...session,
      user: { id: 'user-1' },
    });

    render(await ProfilePage());

    expect(screen.getByRole('img', { name: 'Profile picture unavailable' })).toBeInTheDocument();
    expect(screen.getAllByText('Name unavailable')).toHaveLength(2);
    expect(screen.getAllByText('Email unavailable')).toHaveLength(2);
    expect(screen.queryByText('Authentication provider')).not.toBeInTheDocument();
  });

  it('does not render a profile when authentication redirects', async () => {
    vi.mocked(requireAuth).mockRejectedValue(new Error('redirect'));

    await expect(ProfilePage()).rejects.toThrow('redirect');
    expect(requireAuth).toHaveBeenCalledOnce();
  });
});
