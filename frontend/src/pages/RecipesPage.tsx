import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../api';
import RecipeGrid from '../components/RecipeGrid';
import { ErrorState, Loading } from '../components/QueryState';

type Sort = 'new' | 'title' | 'time';

export default function RecipesPage() {
  const { data, isPending, error, refetch } = useQuery({ queryKey: ['recipes'], queryFn: api.getRecipes });
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<Sort>('new');

  // Поиска на бэкенде пока нет, поэтому фильтруем и сортируем на клиенте.
  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = (data ?? []).filter(
      (r) => !q || r.title.toLowerCase().includes(q) || (r.description ?? '').toLowerCase().includes(q),
    );
    if (sort === 'title') return [...list].sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    if (sort === 'time')
      return [...list].sort((a, b) => (a.cookingTime ?? Infinity) - (b.cookingTime ?? Infinity));
    return [...list].sort((a, b) => b.id - a.id);
  }, [data, search, sort]);

  if (isPending) return <Loading />;
  if (error) return <ErrorState message={error.message} onRetry={() => refetch()} />;

  return (
    <>
      <h1 className="title">Рецепты</h1>

      <div className="toolbar">
        <input
          type="search"
          className="toolbar__search"
          placeholder="Найти по названию или описанию"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Поиск рецептов"
        />
        <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Сортировка">
          <option value="new">Сначала новые</option>
          <option value="title">По названию</option>
          <option value="time">Сначала быстрые</option>
        </select>
      </div>

      {data.length === 0 ? (
        <div className="state">
          <p>В библиотеке пока нет рецептов.</p>
          <Link to="/new" className="btn btn--primary">
            Добавить первый рецепт
          </Link>
        </div>
      ) : visible.length === 0 ? (
        <div className="state">
          <p>По запросу «{search}» ничего не найдено.</p>
          <button type="button" className="btn" onClick={() => setSearch('')}>
            Сбросить поиск
          </button>
        </div>
      ) : (
        <RecipeGrid recipes={visible} />
      )}
    </>
  );
}
