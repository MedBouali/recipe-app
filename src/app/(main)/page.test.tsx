import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Session } from 'next-auth';

import { getCategories, getRandomMeal } from '@/lib/api/mealdb';
import HomePage from './page';

const authMock = vi.hoisted(() => vi.fn<() => Promise<Session | null>>());

vi.mock('@/auth', () => ({
  auth: authMock,
}));

vi.mock('@/lib/api/mealdb', () => ({
  getCategories: vi.fn(),
  getRandomMeal: vi.fn(),
}));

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

const session: Session = {
  user: {
    id: 'user-1',
    name: 'Savorly Cook',
    email: 'cook@example.com',
  },
  expires: '2026-12-10T00:00:00.000Z',
};

describe('HomePage', () => {
  beforeEach(() => {
    authMock.mockReset();
    vi.mocked(getCategories).mockReset();
    vi.mocked(getRandomMeal).mockReset();
    authMock.mockResolvedValue(session);
    vi.mocked(getCategories).mockResolvedValue([]);
    vi.mocked(getRandomMeal).mockResolvedValue(null);
  });

  it('personalizes the hero greeting with the authenticated user name', async () => {
    render(await HomePage());

    expect(screen.getByText('✨ Welcome back, Savorly Cook!')).toBeInTheDocument();
  });
});
