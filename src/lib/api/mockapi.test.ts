import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  createFavoriteForUser,
  getFavoriteForUser,
  getFavoritesForUser,
  removeFavoriteForUser,
  updateFavoriteForUser,
} from './mockapi';

const mockFetch = vi.fn();

const favorite = {
  recipeId: '52772',
  recipeImage: 'https://example.com/recipe.jpg',
  recipeName: 'Teriyaki Chicken',
  userId: 'user-1',
  id: 'favorite-1',
  createdAt: '2026-12-09T11:32:36.637Z',
  updatedAt: '2026-12-09T11:32:36.637Z',
};

function mockResponse(data: unknown, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: vi.fn().mockResolvedValue({ data }),
  };
}

describe('MockAPI favorites', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    mockFetch.mockReset();
  });

  it('fetches all favorites and filters them to the requested user', async () => {
    vi.stubEnv('MOCKAPI_URL', 'https://mockapi.example/v1/savorly/');
    vi.stubEnv('MOCKAPI_API_KEY', 'test-key');
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockResolvedValue(
      mockResponse([
        favorite,
        { ...favorite, id: 'favorite-2', userId: 'user-2' },
      ]),
    );

    await expect(getFavoritesForUser('user-1')).resolves.toEqual([favorite]);
    expect(mockFetch).toHaveBeenCalledWith(
      'https://mockapi.example/v1/savorly/favorites',
      expect.objectContaining({
        method: 'GET',
        cache: 'no-store',
        headers: expect.objectContaining({ 'x-api-key': 'test-key' }),
      }),
    );
  });

  it('returns an existing favorite rather than creating a duplicate', async () => {
    vi.stubEnv('MOCKAPI_URL', 'https://mockapi.example/v1/savorly');
    vi.stubEnv('MOCKAPI_API_KEY', 'test-key');
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockResolvedValue(mockResponse([favorite]));

    await expect(
      createFavoriteForUser({
        recipeId: favorite.recipeId,
        recipeImage: favorite.recipeImage,
        recipeName: favorite.recipeName,
        userId: favorite.userId,
      }),
    ).resolves.toEqual(favorite);
    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(mockFetch.mock.calls[0][1]).toMatchObject({ method: 'GET' });
  });

  it('creates a favorite when the same user has not saved that recipe', async () => {
    vi.stubEnv('MOCKAPI_URL', 'https://mockapi.example/v1/savorly');
    vi.stubEnv('MOCKAPI_API_KEY', 'test-key');
    vi.stubGlobal('fetch', mockFetch);
    mockFetch
      .mockResolvedValueOnce(mockResponse([]))
      .mockResolvedValueOnce(mockResponse(favorite));

    await expect(
      createFavoriteForUser({
        recipeId: favorite.recipeId,
        recipeImage: favorite.recipeImage,
        recipeName: favorite.recipeName,
        userId: favorite.userId,
      }),
    ).resolves.toEqual(favorite);

    expect(mockFetch).toHaveBeenLastCalledWith(
      'https://mockapi.example/v1/savorly/favorites',
      expect.objectContaining({ method: 'POST' }),
    );
  });

  it("does not expose another user's favorite by ID", async () => {
    vi.stubEnv('MOCKAPI_URL', 'https://mockapi.example/v1/savorly');
    vi.stubEnv('MOCKAPI_API_KEY', 'test-key');
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockResolvedValue(mockResponse({ ...favorite, userId: 'user-2' }));

    await expect(getFavoriteForUser(favorite.id, 'user-1')).resolves.toBeNull();
  });

  it('does not update a favorite owned by another user', async () => {
    vi.stubEnv('MOCKAPI_URL', 'https://mockapi.example/v1/savorly');
    vi.stubEnv('MOCKAPI_API_KEY', 'test-key');
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockResolvedValue(mockResponse({ ...favorite, userId: 'user-2' }));

    await expect(
      updateFavoriteForUser(favorite.id, 'user-1', { recipeName: 'New name' }),
    ).resolves.toBeNull();
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  it('removes a favorite only after confirming ownership', async () => {
    vi.stubEnv('MOCKAPI_URL', 'https://mockapi.example/v1/savorly');
    vi.stubEnv('MOCKAPI_API_KEY', 'test-key');
    vi.stubGlobal('fetch', mockFetch);
    mockFetch
      .mockResolvedValueOnce(mockResponse(favorite))
      .mockResolvedValueOnce(mockResponse(null));

    await expect(removeFavoriteForUser(favorite.id, 'user-1')).resolves.toBe(true);

    expect(mockFetch).toHaveBeenLastCalledWith(
      `https://mockapi.example/v1/savorly/favorites/${favorite.id}`,
      expect.objectContaining({ method: 'DELETE' }),
    );
  });

  it("does not delete another user's favorite", async () => {
    vi.stubEnv('MOCKAPI_URL', 'https://mockapi.example/v1/savorly');
    vi.stubEnv('MOCKAPI_API_KEY', 'test-key');
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockResolvedValue(mockResponse({ ...favorite, userId: 'user-2' }));

    await expect(removeFavoriteForUser(favorite.id, 'user-1')).resolves.toBe(false);
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  it('throws when the favorites endpoint returns an error', async () => {
    vi.stubEnv('MOCKAPI_URL', 'https://mockapi.example/v1/savorly');
    vi.stubEnv('MOCKAPI_API_KEY', 'test-key');
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockResolvedValue(mockResponse(null, 503));

    await expect(getFavoritesForUser('user-1')).rejects.toThrow(
      'MockAPI favorites lookup failed: 503',
    );
  });
});
