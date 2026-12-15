import { Link } from 'react-router-dom';
import type { Recipe } from '../types';
import { formatServings, formatTime } from '../utils';
import Thumb from './Thumb';
import FavoriteButton from './FavoriteButton';

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <article className="card">
      <Link to={`/recipes/${recipe.id}`} className="card__link">
        <Thumb recipe={recipe} />
        <div className="card__body">
          <h2 className="card__title">{recipe.title}</h2>
          {(recipe.cookingTime || recipe.servings) && (
            <p className="meta">
              {recipe.cookingTime != null && <span>{formatTime(recipe.cookingTime)}</span>}
              {recipe.servings != null && <span>{formatServings(recipe.servings)}</span>}
            </p>
          )}
        </div>
      </Link>
      <div className="card__fav">
        <FavoriteButton id={recipe.id} />
      </div>
    </article>
  );
}
