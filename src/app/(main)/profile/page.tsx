import { requireAuth } from '@/lib/auth/require-auth';
import { ProfileContent } from '@/features/profile/components/ProfileContent';

export default async function ProfilePage() {
  const session = await requireAuth();

  return <ProfileContent user={session.user} />;
}
