'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { Heart, Search, Utensils, LogOut, User } from 'lucide-react';

import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';

interface HeaderProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  } | null;
}

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Explore', href: '/explore' },
  { label: 'My Cookbook', href: '/favorites' },
];

function isValidImageSrc(src: string | null | undefined): src is string {
  if (!src) {
    return false;
  }

  if (src.startsWith('/')) {
    return !src.startsWith('//');
  }

  try {
    const url = new URL(src);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (error) {
    if (error instanceof TypeError) {
      return false;
    }

    throw error;
  }
}

export function Header({ user }: HeaderProps) {
  const pathname = usePathname();
  const userImage = isValidImageSrc(user?.image) ? user.image : null;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" aria-label="Savorly home" className="flex shrink-0 items-center gap-2">
          <span className="flex size-10 items-center justify-center rounded-full bg-primary text-white">
            <Utensils size={20} />
          </span>

          <span className="text-2xl font-bold tracking-tight text-foreground">
            Savorly<span className="text-primary">.</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative py-2 text-sm font-medium transition-colors',
                  isActive ? 'text-primary' : 'text-muted hover:text-foreground',
                )}
              >
                {item.label}

                {isActive && (
                  <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/explore"
            aria-label="Search recipes"
            className="flex size-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-border/50"
          >
            <Search size={18} />
          </Link>

          <Link
            href="/favorites"
            aria-label="My favorites"
            className="hidden size-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-border/50 sm:flex"
          >
            <Heart size={18} />
          </Link>

          {user ? (
            <details className="relative">
              <summary
                aria-label="User menu"
                className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full border border-border bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden"
              >
                {userImage ? (
                  <Image
                    src={userImage}
                    alt=""
                    width={40}
                    height={40}
                    className="size-10 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-foreground">
                    <User size={18} />
                  </span>
                )}
              </summary>

              <div className="absolute right-0 top-full z-50 mt-2 min-w-48 rounded-xl border border-border bg-surface p-3 shadow-card">
                <p className="truncate px-2 py-2 text-center text-sm font-medium text-foreground">
                  {user.name ?? user.email ?? 'User'}
                </p>
                <hr className="my-2 border-border" />
                <Link
                  href="/profile"
                  className={cn(buttonVariants({ variant: 'ghost' }), 'mt-1 w-full justify-start')}
                >
                  <User size={18} />
                  View profile
                </Link>
                <Button
                  variant="ghost"
                  className="mt-1 w-full justify-start"
                  onClick={() => signOut({ redirectTo: '/' })}
                >
                  <LogOut size={18} />
                  Log out
                </Button>
              </div>
            </details>
          ) : (
            <Link href="/login" className={cn(buttonVariants({ size: 'md' }), 'h-10')}>
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
