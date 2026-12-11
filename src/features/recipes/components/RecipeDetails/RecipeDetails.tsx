import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RecipeImage } from '@/components/ui/recipe-image';
import { FavoriteButton } from '@/features/favorites/components/FavoriteButton';
import type { Meal } from '@/types/meal';

interface RecipeDetailsProps {
  meal: Meal;
  isFavorite?: boolean;
}

function getIngredients(meal: Meal) {
  return Array.from({ length: 20 }, (_, index) => {
    const ingredient = meal[`strIngredient${index + 1}`]?.trim();
    const measure = meal[`strMeasure${index + 1}`]?.trim();

    return {
      ingredient,
      measure,
    };
  }).filter(({ ingredient }) => ingredient);
}

export function RecipeDetails({ meal, isFavorite = false }: RecipeDetailsProps) {
  const ingredients = getIngredients(meal);
  const tags = meal.strTags?.split(',').map((tag) => tag.trim()).filter(Boolean) ?? [];
  const instructions = meal.strInstructions
    .split(/\r?\n+/)
    .map((instruction) => instruction.trim())
    .filter(Boolean);

  return (
    <article className="space-y-10">
      <Link href="/explore" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
        <span aria-hidden="true">&larr;</span>
        Back to Explore
      </Link>

      <header className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className="overflow-hidden rounded-card">
          <RecipeImage
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="aspect-[4/3] w-full"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div>
          <div className="mb-4 flex flex-wrap gap-2">
            <Badge>{meal.strCategory}</Badge>
            <Badge variant="secondary">{meal.strArea}</Badge>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {meal.strMeal}
          </h1>

          {tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <p className="mt-6 text-sm leading-7 text-muted">
            Get everything ready and follow the instructions below to prepare this delicious recipe.
          </p>

          <FavoriteButton
            recipe={{
              recipeId: meal.idMeal,
              recipeImage: meal.strMealThumb,
              recipeName: meal.strMeal,
            }}
            initialIsFavorite={isFavorite}
            className="mt-6 max-w-sm"
          />
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <CardHeader>
            <CardTitle>Ingredients</CardTitle>
          </CardHeader>

          <CardContent>
            {ingredients.length > 0 ? (
              <ul aria-label="Ingredients" className="space-y-4">
                {ingredients.map(({ ingredient, measure }, index) => (
                  <li
                    key={`${ingredient}-${index}`}
                    className="flex items-start justify-between gap-4 border-b border-border pb-3 last:border-0"
                  >
                    <span className="font-medium text-foreground">{ingredient}</span>
                    <span className="text-right text-sm text-muted">{measure || 'As needed'}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted">No ingredients are available for this recipe.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cooking Instructions</CardTitle>
          </CardHeader>

          <CardContent>
            {instructions.length > 0 ? (
              <ol className="list-decimal space-y-4 pl-5 text-sm leading-7 text-muted marker:font-semibold marker:text-primary">
                {instructions.map((instruction, index) => (
                  <li key={`${index}-${instruction}`}>{instruction}</li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-muted">No cooking instructions are available.</p>
            )}
          </CardContent>
        </Card>
      </div>

      {meal.strYoutube && (
        <a
          href={meal.strYoutube}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex font-medium text-primary transition-colors hover:text-primary-dark"
        >
          Watch the cooking tutorial on YouTube
        </a>
      )}
    </article>
  );
}
