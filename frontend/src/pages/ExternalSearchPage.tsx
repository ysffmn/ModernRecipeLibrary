import { useState } from 'react';

type Meal = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
};

export default function ExternalSearchPage() {
  const [query, setQuery] = useState('');
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function search(event: React.FormEvent) {
    event.preventDefault();

    if (!query.trim()) return;

    setLoading(true);
    setError('');
    setMeals([]);

    try {
      const response = await fetch(
        `/api/external/recipes/search?query=${encodeURIComponent(query)}`
      );

      if (!response.ok) {
        throw new Error('Ошибка при получении рецептов');
      }

      const data = await response.json();
      setMeals(data.meals ?? []);

      if (!data.meals) {
        setError('Рецепты не найдены. Попробуй другое название.');
      }
    } catch {
      setError('Не удалось получить рецепты. Проверь работу backend.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <h1 className="title">Поиск рецептов</h1>
      <p>Ищи блюда в международной базе TheMealDB.</p>

      <form onSubmit={search} style={{ display: 'flex', gap: 12, margin: '24px 0' }}>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Например, Arrabiata"
          style={{ flex: 1, padding: 12, borderRadius: 8, border: '1px solid #ccc' }}
        />
        <button className="btn btn--primary" type="submit" disabled={loading}>
          {loading ? 'Поиск...' : 'Найти'}
        </button>
      </form>

      {error && <p>{error}</p>}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: 20
      }}>
        {meals.map((meal) => (
          <article key={meal.idMeal} style={{
            border: '1px solid #ddd',
            borderRadius: 12,
            overflow: 'hidden',
            paddingBottom: 16
          }}>
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              style={{ width: '100%', display: 'block' }}
            />
            <div style={{ padding: 14 }}>
              <h2>{meal.strMeal}</h2>
              <p>{meal.strCategory} · {meal.strArea}</p>
              <details>
                <summary>Способ приготовления</summary>
                <p style={{ lineHeight: 1.6 }}>{meal.strInstructions}</p>
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
