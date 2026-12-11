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
  it('redirects unauthenticated users to the login page', async () => {
    vi.mocked(auth).mockResolvedValue(null as never);

    await expect(requireAuth()).rejects.toThrow('Redirected to /login');
    expect(redirectMock).toHaveBeenCalledWith('/login');
  });
});
