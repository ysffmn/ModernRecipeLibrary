import { Link, NavLink, Route, Routes } from 'react-router-dom';
import RecipesPage from './pages/RecipesPage';
import FavoritesPage from './pages/FavoritesPage';
import RecipePage from './pages/RecipePage';
import NewRecipePage from './pages/NewRecipePage';
import ExternalSearchPage from './pages/ExternalSearchPage';
import { useFavorites } from './favorites';

export default function App() {
  const favorites = useFavorites();

  return (
    <>
      <header className="header">
        <div className="container header__inner">
          <Link to="/" className="brand">
            ModernRecipeLibrary
          </Link>

          <nav className="nav" aria-label="Основная навигация">
            <NavLink to="/" end>Рецепты</NavLink>
            <NavLink to="/external-search">Поиск блюд</NavLink>
            <NavLink to="/favorites">
              Избранное
              {favorites.ids.length > 0 && (
                <span className="badge">{favorites.ids.length}</span>
              )}
            </NavLink>
          </nav>

          <Link to="/new" className="btn btn--primary">
            Добавить рецепт
          </Link>
        </div>
      </header>

      <main className="container main">
        <Routes>
          <Route path="/" element={<RecipesPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/recipes/:id" element={<RecipePage />} />
          <Route path="/new" element={<NewRecipePage />} />
          <Route path="/external-search" element={<ExternalSearchPage />} />
          <Route
            path="*"
            element={
              <div className="state">
                <h1 className="title">Страница не найдена</h1>
                <Link to="/" className="btn">К списку рецептов</Link>
              </div>
            }
          />
        </Routes>
      </main>
    </>
  );
}
