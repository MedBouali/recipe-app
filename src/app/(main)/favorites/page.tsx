import { requireAuth } from '@/lib/auth/require-auth';

export default async function FavoritesPage() {
  const session = await requireAuth('/favorites');

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold">My Favorites</h1>

      <p className="mt-4 text-muted">Welcome, {session.user.name ?? 'User'}!</p>
    </main>
  );
}
