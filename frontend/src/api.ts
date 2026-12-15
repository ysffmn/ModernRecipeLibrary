import type { Recipe, RecipeInput } from './types';

const BASE = import.meta.env.VITE_API_URL ?? '';

export class ApiError extends Error {
  status: number;
  /** Ошибки валидации по полям: { title: "Название рецепта обязательно" } */
  fieldErrors: Record<string, string>;

  constructor(message: string, status: number, fieldErrors: Record<string, string> = {}) {
    super(message);
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(BASE + path, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...init?.headers },
    });
  } catch {
    throw new ApiError('Нет связи с сервером. Проверьте, что бэкенд запущен на порту 8080.', 0);
  }

  if (!res.ok) {
    let body: unknown = null;
    try {
      body = await res.json();
    } catch {
      /* тело ответа не JSON */
    }
    const obj = (body && typeof body === 'object' ? body : {}) as Record<string, string>;

    if (res.status === 400 && !('error' in obj)) {
      throw new ApiError('Проверьте поля формы.', 400, obj);
    }
    throw new ApiError(obj.error ?? `Ошибка сервера (${res.status}).`, res.status);
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const api = {
  getRecipes: () => request<Recipe[]>('/api/recipes'),
  getRecipe: (id: number) => request<Recipe>(`/api/recipes/${id}`),
  createRecipe: (data: RecipeInput) =>
    request<Recipe>('/api/recipes', { method: 'POST', body: JSON.stringify(data) }),
  deleteRecipe: (id: number) => request<void>(`/api/recipes/${id}`, { method: 'DELETE' }),
};
