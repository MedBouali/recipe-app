'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, Search, Utensils } from 'lucide-react';

import { cn } from '@/lib/utils/cn';

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Explore', href: '/explore' },
  { label: 'My Cookbook', href: '/favorites' },
];

export function Header() {
  const pathname = usePathname();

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
        </div>
      </div>
    </header>
  );
}
