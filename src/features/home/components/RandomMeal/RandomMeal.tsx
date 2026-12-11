'use client';

import Link from 'next/link';
import { useState, useTransition } from 'react';
import { ArrowRight, LoaderCircle, Sparkles } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { RecipeImage } from '@/components/ui/recipe-image';
import { getRandomMealAction, type RandomMealResult } from '@/features/home/actions';

export function RandomMeal() {
  const [result, setResult] = useState<RandomMealResult | null>(null);
  const [isPending, startTransition] = useTransition();

  function pickRandomMeal() {
    startTransition(async () => {
      try {
        setResult(await getRandomMealAction());
      } catch {
        setResult({ status: 'error' });
      }
    });
  }

  const meal = result?.status === 'success' ? result.meal : null;

  return (
    <section
      aria-labelledby="random-meal-heading"
      className="mx-auto max-w-7xl px-6 py-12 lg:px-8"
    >
      <Card className="overflow-hidden border-0 bg-cream shadow-card">
        <div className="grid items-center gap-8 p-6 sm:p-8 md:grid-cols-2 md:gap-10 md:p-10">
          <div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
              <Sparkles size={17} />
              Need a little inspiration?
            </span>
            <h2
              id="random-meal-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-foreground md:text-3xl"
            >
              Surprise me
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-muted sm:text-base">
              Not sure what to cook? Let us pick something delicious for you.
            </p>

            <Button
              className="mt-6"
              size="lg"
              onClick={pickRandomMeal}
              disabled={isPending}
              aria-busy={isPending}
            >
              {isPending ? (
                <>
                  <LoaderCircle className="animate-spin" size={18} />
                  Finding a recipe...
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  Surprise Me
                </>
              )}
            </Button>

            {result?.status === 'error' && (
              <p className="mt-4 text-sm text-danger" role="alert">
                We couldn&apos;t find a recipe right now. Please try again.
              </p>
            )}
            {result?.status === 'empty' && (
              <p className="mt-4 text-sm text-muted" role="status">
                No recipe found this time. Please try again.
              </p>
            )}
          </div>

          <div aria-live="polite" aria-busy={isPending}>
            {meal ? (
              <div className="grid overflow-hidden rounded-card bg-surface shadow-card sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <RecipeImage
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  className="aspect-[4/3] sm:aspect-auto sm:min-h-52"
                  sizes="(max-width: 640px) 100vw, 40vw"
                />
                <div className="flex flex-col items-start justify-center p-5 sm:p-6">
                  {meal.strCategory && <Badge variant="primary">{meal.strCategory}</Badge>}
                  <h3 className="mt-3 text-lg font-bold leading-tight text-foreground sm:text-xl">
                    {meal.strMeal}
                  </h3>
                  <Link
                    href={`/recipes/${meal.idMeal}`}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
                  >
                    View Recipe
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="flex min-h-56 flex-col items-center justify-center rounded-card border border-dashed border-primary/20 bg-surface/70 p-6 text-center transition-colors">
                <span className="flex size-14 items-center justify-center rounded-full bg-secondary/20 text-primary">
                  {isPending ? (
                    <LoaderCircle className="animate-spin" size={26} />
                  ) : (
                    <Sparkles size={26} />
                  )}
                </span>
                <p className="mt-4 text-sm font-medium text-muted">
                  {isPending
                    ? 'Finding your next favorite...'
                    : 'A delicious idea is one click away.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </Card>
    </section>
  );
}
