import { auth } from '@/auth';
import { Hero } from '@/features/home/components/Hero/Hero';
import { FeaturedRecipe } from '@/features/home/components/FeaturedRecipe/FeaturedRecipe';
import { RandomMeal } from '@/features/home/components/RandomMeal/RandomMeal';
import { CategorySection } from '@/features/home/components/CategorySection/CategorySection';

import { getCategories, getRandomMeal } from '@/lib/api/mealdb';

export default async function HomePage() {
  const [session, [featuredResult, categoriesResult]] = await Promise.all([
    auth(),
    Promise.allSettled([getRandomMeal(), getCategories()]),
  ]);

  const featuredMeal = featuredResult.status === 'fulfilled' ? featuredResult.value : null;

  const categories = categoriesResult.status === 'fulfilled' ? categoriesResult.value : [];
  const userName = session?.user?.name || session?.user?.email;

  return (
    <>
      <Hero userName={userName} />

      <FeaturedRecipe meal={featuredMeal} />

      <RandomMeal />

      <CategorySection categories={categories} />
    </>
  );
}
