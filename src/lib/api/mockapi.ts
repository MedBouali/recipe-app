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
  const baseUrl = process.env.MOCKAPI_URL;

  if (!baseUrl) {
    throw new Error('MOCKAPI_URL is not configured');
  }

  return `${baseUrl.replace(/\/+$/, '')}/users`;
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
