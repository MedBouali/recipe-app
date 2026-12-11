import Image from 'next/image';
import type { Session } from 'next-auth';
import { UserRound } from 'lucide-react';

import { Card } from '@/components/ui/card';
import { ProfileActions } from '@/features/profile/components/ProfileActions';

interface ProfileContentProps {
  user: Session['user'];
}

export function ProfileContent({ user }: ProfileContentProps) {
  const providerName = user.provider
    ? user.provider.replace(/^\w/, (letter) => letter.toUpperCase())
    : null;

  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
          Your Savorly account
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Your profile
        </h1>
        <p className="mt-3 max-w-2xl text-muted">
          Manage your account and jump back into discovering recipes.
        </p>
      </header>

      <Card className="p-6 sm:p-8">
        <div className="flex flex-col items-center gap-5 border-b border-border pb-7 text-center sm:flex-row sm:text-left">
          {user.image ? (
            <Image
              src={user.image}
              alt={`${user.name ?? 'Your'} profile picture`}
              width={96}
              height={96}
              className="size-24 rounded-full object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label="Profile picture unavailable"
              className="flex size-24 items-center justify-center rounded-full bg-secondary/40 text-foreground"
            >
              <UserRound size={36} aria-hidden="true" />
            </div>
          )}
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              {user.name ?? 'Name unavailable'}
            </h2>
            <p className="mt-1 text-muted">{user.email ?? 'Email unavailable'}</p>
          </div>
        </div>

        <dl className="grid gap-5 py-7 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-medium text-muted">Full name</dt>
            <dd className="mt-1 font-medium text-foreground">
              {user.name ?? 'Name unavailable'}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted">Email address</dt>
            <dd className="mt-1 break-all font-medium text-foreground">
              {user.email ?? 'Email unavailable'}
            </dd>
          </div>
          {providerName && (
            <div>
              <dt className="text-sm font-medium text-muted">Authentication provider</dt>
              <dd className="mt-1 font-medium text-foreground">{providerName}</dd>
            </div>
          )}
        </dl>

        <div className="border-t border-border pt-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">
            Quick links
          </h2>
          <ProfileActions />
        </div>
      </Card>
    </section>
  );
}
