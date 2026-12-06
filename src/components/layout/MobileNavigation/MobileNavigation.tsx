'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookHeart, Compass, House } from 'lucide-react';

import { cn } from '@/lib/utils/cn';

const navigation = [
  {
    label: 'Home',
    href: '/',
    icon: House,
  },
  {
    label: 'Explore',
    href: '/explore',
    icon: Compass,
  },
  {
    label: 'My Cookbook',
    href: '/favorites',
    icon: BookHeart,
  },
];

export function MobileNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface/95 px-4 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center justify-around">
        {navigation.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === '/'
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'flex min-w-20 flex-col items-center gap-1 rounded-xl px-3 py-2 transition-colors',
                isActive ? 'text-primary' : 'text-muted hover:text-foreground',
              )}
            >
              <Icon size={21} strokeWidth={isActive ? 2.5 : 1.8} />

              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
