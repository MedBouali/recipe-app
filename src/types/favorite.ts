export interface Favorite {
  recipeId: string;
  recipeImage: string;
  recipeName: string;
  userId: string;
  id: string;
  createdAt: string;
  updatedAt: string;
}

export type CreateFavorite = Pick<Favorite, 'recipeId' | 'recipeImage' | 'recipeName' | 'userId'>;

export type UpdateFavorite = Partial<
  Pick<Favorite, 'recipeId' | 'recipeImage' | 'recipeName'>
>;
