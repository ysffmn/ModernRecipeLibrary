// Соответствует RecipeResponse.java
export interface Recipe {
  id: number;
  title: string;
  description: string | null;
  imageUrl: string | null;
  cookingTime: number | null; // минуты
  servings: number | null;
}

// Соответствует RecipeRequest.java
export interface RecipeInput {
  title: string;
  description: string | null;
  imageUrl: string | null;
  cookingTime: number | null;
  servings: number | null;
}
