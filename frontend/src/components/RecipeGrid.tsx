import type { Recipe } from '../types';
import RecipeCard from './RecipeCard';

export default function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  return (
    <div className="grid">
      {recipes.map((r) => (
        <RecipeCard key={r.id} recipe={r} />
      ))}
    </div>
  );
}
