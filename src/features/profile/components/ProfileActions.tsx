'use client';

import Link from 'next/link';
import { signOut } from 'next-auth/react';
import { BookHeart, Compass, House, LogOut } from 'lucide-react';

import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';

export function ProfileActions() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Link href="/favorites" className={buttonVariants({ variant: 'primary', size: 'md' })}>
        <BookHeart size={18} aria-hidden="true" />
        My Cookbook
      </Link>
      <Link href="/explore" className={buttonVariants({ variant: 'outline', size: 'md' })}>
        <Compass size={18} aria-hidden="true" />
        Explore recipes
      </Link>
      <Button
        variant="ghost"
        className="justify-start sm:justify-center"
        onClick={() => signOut({ redirectTo: '/' })}
      >
        <LogOut size={18} aria-hidden="true" />
        Log out
      </Button>
      <Link
        href="/"
        className={cn(
          buttonVariants({ variant: 'ghost', size: 'md' }),
          'justify-start sm:justify-center',
        )}
      >
        <House size={18} aria-hidden="true" />
        Return home
      </Link>
    </div>
  );
}
