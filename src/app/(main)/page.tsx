import { Hero } from '@/features/home/components/Hero/Hero';
import { FeaturedRecipe } from '@/features/home/components/FeaturedRecipe/FeaturedRecipe';
import { CategorySection } from '@/features/home/components/CategorySection/CategorySection';

import { getCategories, getRandomMeal } from '@/lib/api/mealdb';

export default async function HomePage() {
  const [featuredResult, categoriesResult] = await Promise.allSettled([
    getRandomMeal(),
    getCategories(),
  ]);

  const featuredMeal = featuredResult.status === 'fulfilled' ? featuredResult.value : null;

  const categories = categoriesResult.status === 'fulfilled' ? categoriesResult.value : [];

  return (
    <>
      <Hero />

      <FeaturedRecipe meal={featuredMeal} />

      <CategorySection categories={categories} />
    </>
  );
}
