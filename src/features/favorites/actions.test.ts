import { beforeEach, describe, expect, it, vi } from 'vitest';

import { removeFavoriteAction } from './actions';
import { removeFavoriteForUser } from '@/lib/api/mockapi';
import { requireAuth } from '@/lib/auth/require-auth';

const { revalidatePathMock } = vi.hoisted(() => ({
  revalidatePathMock: vi.fn(),
}));

vi.mock('next/cache', () => ({
  revalidatePath: revalidatePathMock,
}));

vi.mock('@/lib/api/mockapi', () => ({
  removeFavoriteForUser: vi.fn(),
}));

vi.mock('@/lib/auth/require-auth', () => ({
  requireAuth: vi.fn(),
}));

describe('removeFavoriteAction', () => {
  beforeEach(() => {
    vi.mocked(requireAuth).mockReset();
    vi.mocked(removeFavoriteForUser).mockReset();
    revalidatePathMock.mockReset();
    vi.mocked(requireAuth).mockResolvedValue({
      user: { id: 'user-1' },
      expires: '2099-01-01T00:00:00.000Z',
    });
  });

  it('uses the authenticated user and refreshes the cookbook after removal', async () => {
    vi.mocked(removeFavoriteForUser).mockResolvedValue(true);

    await expect(removeFavoriteAction('favorite-1')).resolves.toEqual({ success: true });

    expect(removeFavoriteForUser).toHaveBeenCalledWith('favorite-1', 'user-1');
    expect(revalidatePathMock).toHaveBeenCalledWith('/favorites');
  });

  it('does not refresh the page if the favorite was not removed', async () => {
    vi.mocked(removeFavoriteForUser).mockResolvedValue(false);

    await expect(removeFavoriteAction('favorite-1')).resolves.toMatchObject({
      success: false,
    });

    expect(revalidatePathMock).not.toHaveBeenCalled();
  });
});
