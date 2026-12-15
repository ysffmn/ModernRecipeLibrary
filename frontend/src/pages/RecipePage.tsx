import { Link, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../api';
import { formatServings, formatTime } from '../utils';
import Thumb from '../components/Thumb';
import FavoriteButton from '../components/FavoriteButton';
import { ErrorState, Loading } from '../components/QueryState';

export default function RecipePage() {
  const id = Number(useParams().id);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: recipe, isPending, error, refetch } = useQuery({
    queryKey: ['recipe', id],
    queryFn: () => api.getRecipe(id),
    enabled: Number.isFinite(id),
  });

  const remove = useMutation({
    mutationFn: () => api.deleteRecipe(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['recipes'] });
      queryClient.removeQueries({ queryKey: ['recipe', id] });
      navigate('/');
    },
  });

  if (!Number.isFinite(id)) return <ErrorState message="Некорректный адрес рецепта." />;
  if (isPending) return <Loading />;
  if (error) return <ErrorState message={error.message} onRetry={() => refetch()} />;

  return (
    <article className="recipe">
      <Link to="/" className="back">
        ← Все рецепты
      </Link>

      <Thumb recipe={recipe} large />

      <h1 className="title">{recipe.title}</h1>

      {(recipe.cookingTime != null || recipe.servings != null) && (
        <p className="meta meta--big">
          {recipe.cookingTime != null && <span>{formatTime(recipe.cookingTime)}</span>}
          {recipe.servings != null && <span>{formatServings(recipe.servings)}</span>}
        </p>
      )}

      <div className="actions">
        <FavoriteButton id={recipe.id} withLabel />
        <button
          type="button"
          className="btn btn--danger"
          disabled={remove.isPending}
          onClick={() => {
            if (window.confirm(`Удалить рецепт «${recipe.title}»? Это действие нельзя отменить.`)) {
              remove.mutate();
            }
          }}
        >
          {remove.isPending ? 'Удаляем…' : 'Удалить'}
        </button>
      </div>

      {remove.error && (
        <p className="form__error" role="alert">
          {remove.error.message}
        </p>
      )}

      {recipe.description ? (
        <p className="recipe__text">{recipe.description}</p>
      ) : (
        <p className="recipe__text recipe__text--empty">У этого рецепта пока нет описания.</p>
      )}
    </article>
  );
}
