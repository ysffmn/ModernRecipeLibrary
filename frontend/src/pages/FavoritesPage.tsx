import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../api';
import { useFavorites } from '../favorites';
import RecipeGrid from '../components/RecipeGrid';
import { ErrorState, Loading } from '../components/QueryState';

export default function FavoritesPage() {
  const { ids } = useFavorites();
  const { data, isPending, error, refetch } = useQuery({ queryKey: ['recipes'], queryFn: api.getRecipes });

  if (isPending) return <Loading />;
  if (error) return <ErrorState message={error.message} onRetry={() => refetch()} />;

  const recipes = data.filter((r) => ids.includes(r.id));

  return (
    <>
      <h1 className="title">Избранное</h1>
      {recipes.length === 0 ? (
        <div className="state">
          <p>Здесь появятся рецепты, которые вы отметите сердечком.</p>
          <Link to="/" className="btn">
            Выбрать рецепты
          </Link>
        </div>
      ) : (
        <RecipeGrid recipes={recipes} />
      )}
    </>
  );
}
