import { requireAuth } from '@/lib/auth/require-auth';
import { getFavoritesForUser } from '@/lib/api/mockapi';
import { FavoritesContent } from '@/features/favorites/components/FavoritesContent';

export default async function FavoritesPage() {
  const session = await requireAuth('/favorites');

  let favorites = null;

  try {
    favorites = await getFavoritesForUser(session.user.id);
  } catch (error) {
    console.error('Failed to load favorites:', error);
  }

  return <FavoritesContent favorites={favorites} />;
}
