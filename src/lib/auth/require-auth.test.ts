import { describe, expect, it, vi } from 'vitest';

import { auth } from '@/auth';
import { requireAuth } from './require-auth';

const { redirectMock } = vi.hoisted(() => ({
  redirectMock: vi.fn((path: string) => {
    throw new Error(`Redirected to ${path}`);
  }),
}));

vi.mock('@/auth', () => ({
  auth: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  redirect: redirectMock,
}));

describe('requireAuth', () => {
  it('redirects unauthenticated users to sign-in with the return path', async () => {
    vi.mocked(auth).mockResolvedValue(null as never);

    await expect(requireAuth('/favorites')).rejects.toThrow(
      'Redirected to /api/auth/signin?callbackUrl=%2Ffavorites',
    );
    expect(redirectMock).toHaveBeenCalledWith(
      '/api/auth/signin?callbackUrl=%2Ffavorites',
    );
  });
});
