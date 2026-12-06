import Link from 'next/link';
import { Utensils } from 'lucide-react';
import { SiInstagram, SiFacebook, SiX } from '@icons-pack/react-simple-icons';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Explore recipes', href: '/explore' },
  { label: 'My cookbook', href: '/favorites' },
];

const categories = ['Chicken', 'Seafood', 'Dessert', 'Pasta'];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2" aria-label="Savorly home">
              <span className="flex size-9 items-center justify-center rounded-full bg-primary text-white">
                <Utensils size={18} />
              </span>

              <span className="text-xl font-bold">
                Savorly<span className="text-primary">.</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-6 text-muted">
              Discover delicious recipes, explore new flavors and make every meal special.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Quick links</h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Categories</h3>

            <ul className="space-y-3">
              {categories.map((category) => (
                <li key={category}>
                  <Link
                    href={`/explore?category=${encodeURIComponent(category)}`}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Follow us</h3>

            <div className="flex items-center gap-2">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary"
              >
                <SiInstagram size={18} />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary"
              >
                <SiFacebook size={18} />
              </a>
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="inline-flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary"
              >
                <SiX size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="text-center text-xs text-muted">
            © {new Date().getFullYear()} Savorly. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
