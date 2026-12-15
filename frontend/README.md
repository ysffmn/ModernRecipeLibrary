# ModernRecipeLibrary: frontend

React + TypeScript + Vite.

## Запуск
1. Запустите бэкенд (`cd backend && docker compose up -d`, затем Spring Boot на :8080).
2. В папке frontend: `npm install`, затем `npm run dev`.
3. Откройте http://localhost:5173

В dev-режиме запросы `/api/*` проксируются на `localhost:8080` (см. `vite.config.ts`), CORS настраивать не нужно.
Для продакшена задайте `VITE_API_URL` (см. `.env.example`) и разрешите этот origin в CORS на бэкенде.

## Что временно сделано на клиенте
- Поиск и сортировка: фильтрация загруженного списка (`pages/RecipesPage.tsx`).
- Избранное: id в localStorage (`src/favorites.ts`).
Когда на бэкенде появятся эндпоинты, меняются только эти места.
