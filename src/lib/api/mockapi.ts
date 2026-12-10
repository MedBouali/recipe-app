import type { CreateFavorite, Favorite, UpdateFavorite } from '@/types/favorite';

interface MockApiUser {
  id: string;
  provider: string;
  providerAccountId: string;
  email: string;
  name: string;
  image: string;
  createdAt?: string;
  updatedAt?: string;
}

interface MockApiResponse<T> {
  data: T;
}

interface CreateMockApiUser {
  provider: string;
  providerAccountId: string;
  email: string;
  name: string;
  image: string;
}

function getUsersUrl(): string {
  return `${getBaseUrl()}/users`;
}

function getFavoritesUrl(id?: string): string {
  return `${getBaseUrl()}/favorites${id ? `/${encodeURIComponent(id)}` : ''}`;
}

function getBaseUrl(): string {
  const baseUrl = process.env.MOCKAPI_URL;

  if (!baseUrl) {
    throw new Error('MOCKAPI_URL is not configured');
  }

  return baseUrl.replace(/\/+$/, '');
}

function getHeaders(): HeadersInit {
  const apiKey = process.env.MOCKAPI_API_KEY;

  if (!apiKey) {
    throw new Error('MOCKAPI_API_KEY is not configured');
  }

  return {
    'Content-Type': 'application/json',
    'x-api-key': apiKey,
  };
}

export async function findOrCreateMockApiUser(userData: CreateMockApiUser): Promise<MockApiUser> {
  const url = getUsersUrl();
  const headers = getHeaders();

  const response = await fetch(url, {
    method: 'GET',
    headers,
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`MockAPI user lookup failed: ${response.status}`);
  }

  const result: MockApiResponse<MockApiUser[]> = await response.json();

  const existingUser = result.data.find(
    (user) =>
      user.provider === userData.provider && user.providerAccountId === userData.providerAccountId,
  );

  if (existingUser) {
    return existingUser;
  }

  const createResponse = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(userData),
  });

  if (!createResponse.ok) {
    throw new Error(`MockAPI user creation failed: ${createResponse.status}`);
  }

  const createdResult: MockApiResponse<MockApiUser> = await createResponse.json();

  return createdResult.data;
}

export async function getFavoritesForUser(userId: string): Promise<Favorite[]> {
  if (!userId) {
    throw new Error('A user ID is required to load favorites');
  }

  const response = await fetch(getFavoritesUrl(), {
    method: 'GET',
    headers: getHeaders(),
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`MockAPI favorites lookup failed: ${response.status}`);
  }

  const result: MockApiResponse<Favorite[]> = await response.json();

  return result.data.filter((favorite) => favorite.userId === userId);
}

export async function getFavoriteForUser(id: string, userId: string): Promise<Favorite | null> {
  if (!id || !userId) {
    throw new Error('A favorite ID and user ID are required');
  }

  const response = await fetch(getFavoritesUrl(id), {
    method: 'GET',
    headers: getHeaders(),
    cache: 'no-store',
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`MockAPI favorite lookup failed: ${response.status}`);
  }

  const result: MockApiResponse<Favorite> = await response.json();
  const favorite = result.data;

  return favorite.userId === userId ? favorite : null;
}

export async function createFavoriteForUser(data: CreateFavorite): Promise<Favorite> {
  if (!data.userId || !data.recipeId) {
    throw new Error('A user ID and recipe ID are required to save a favorite');
  }

  const favorites = await getFavoritesForUser(data.userId);
  const existingFavorite = favorites.find((favorite) => favorite.recipeId === data.recipeId);

  if (existingFavorite) {
    return existingFavorite;
  }

  const response = await fetch(getFavoritesUrl(), {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`MockAPI favorite creation failed: ${response.status}`);
  }

  const result: MockApiResponse<Favorite> = await response.json();

  return result.data;
}

export async function updateFavoriteForUser(
  id: string,
  userId: string,
  updates: UpdateFavorite,
): Promise<Favorite | null> {
  const favorite = await getFavoriteForUser(id, userId);

  if (!favorite) {
    return null;
  }

  if (updates.recipeId && updates.recipeId !== favorite.recipeId) {
    const userFavorites = await getFavoritesForUser(userId);

    if (userFavorites.some((item) => item.recipeId === updates.recipeId && item.id !== id)) {
      throw new Error('This recipe is already saved as a favorite');
    }
  }

  const response = await fetch(getFavoritesUrl(id), {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify({ ...favorite, ...updates, userId }),
  });

  if (!response.ok) {
    throw new Error(`MockAPI favorite update failed: ${response.status}`);
  }

  const result: MockApiResponse<Favorite> = await response.json();

  return result.data;
}

export async function removeFavoriteForUser(id: string, userId: string): Promise<boolean> {
  const favorite = await getFavoriteForUser(id, userId);

  if (!favorite) {
    return false;
  }

  const response = await fetch(getFavoritesUrl(id), {
    method: 'DELETE',
    headers: getHeaders(),
  });

  if (!response.ok) {
    throw new Error(`MockAPI favorite removal failed: ${response.status}`);
  }

  return true;
}
