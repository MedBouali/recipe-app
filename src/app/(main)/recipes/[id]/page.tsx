import { notFound } from 'next/navigation';

import { RecipeDetails } from '@/features/recipes/components/RecipeDetails';
import { getMealById } from '@/lib/api/mealdb';

interface RecipePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function RecipePage({ params }: RecipePageProps) {
  const { id } = await params;
  const meal = await getMealById(id);

  if (!meal) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <RecipeDetails meal={meal} />
    </main>
  );
}
