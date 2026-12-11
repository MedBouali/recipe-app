import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';

interface HeroProps {
  userName?: string | null;
}

export function Hero({ userName }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24 lg:px-8">
        <div className="max-w-xl">
          <span className="mb-5 inline-flex rounded-full bg-secondary/20 px-4 py-2 text-sm font-semibold text-primary-dark">
            ✨ {userName ? `Welcome back, ${userName}!` : 'Discover your next favorite meal'}
          </span>

          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Cooking made <span className="text-primary">deliciously</span> simple.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-muted md:text-lg">
            Explore inspiring recipes, discover new flavors and bring something wonderful to your
            table.
          </p>

          <form
            action="/explore"
            method="GET"
            role="search"
            className="mt-8 flex items-center gap-2 rounded-2xl border border-border bg-surface p-2 shadow-card"
          >
            <Search className="ml-3 shrink-0 text-muted" size={21} />

            <input
              type="search"
              name="search"
              placeholder="What would you like to cook?"
              aria-label="Search recipes"
              className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm outline-none placeholder:text-muted"
            />

            <button
              type="submit"
              className="flex shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              Search
              <ArrowRight size={16} />
            </button>
          </form>

          <div className="mt-6 flex flex-wrap gap-2 text-sm text-muted">
            <span>Popular:</span>
            {['Chicken', 'Pasta', 'Seafood', 'Dessert'].map((item) => (
              <Link
                key={item}
                href={`/explore?category=${encodeURIComponent(item)}`}
                className="font-medium text-foreground underline decoration-border underline-offset-4 hover:text-primary"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -inset-5 rounded-full bg-secondary/20 blur-3xl" />

          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-secondary/20">
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <span className="text-7xl">🍝</span>
                <p className="mt-3 text-sm font-medium text-muted">
                  Something delicious is cooking...
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-3 rounded-2xl bg-surface px-5 py-4 shadow-card md:-left-8">
            <p className="text-sm font-bold">Made with love</p>
            <p className="mt-1 text-xs text-muted">One recipe at a time ❤️</p>
          </div>
        </div>
      </div>
    </section>
  );
}
