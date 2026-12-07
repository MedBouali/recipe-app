import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RecipeImage } from '@/components/ui/recipe-image';
import type { Meal } from '@/types/meal';

interface RecipeDetailsProps {
  meal: Meal;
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

export function RecipeDetails({ meal }: RecipeDetailsProps) {
  const ingredients = getIngredients(meal);

  return (
    <article className="space-y-10">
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

          {meal.strTags && (
            <div className="mt-4 flex flex-wrap gap-2">
              {meal.strTags.split(',').map((tag) => (
                <Badge key={tag.trim()} variant="outline">
                  {tag.trim()}
                </Badge>
              ))}
            </div>
          )}

          <p className="mt-6 text-sm leading-7 text-muted">
            Get everything ready and follow the instructions below to prepare this delicious recipe.
          </p>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <CardHeader>
            <CardTitle>Ingredients</CardTitle>
          </CardHeader>

          <CardContent>
            <ul className="space-y-4">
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
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cooking Instructions</CardTitle>
          </CardHeader>

          <CardContent>
            <p className="whitespace-pre-line text-sm leading-8 text-muted">
              {meal.strInstructions}
            </p>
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
