import { useSyncExternalStore } from 'react';

// Пока на бэкенде нет избранного, храним id рецептов в localStorage.
// Когда появится API, заменить реализацию здесь: компоненты менять не придётся.
const KEY = 'mrl:favorites';

function read(): number[] {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(value) ? value.filter((n): n is number => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

let ids = read();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function emit() {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {
    /* localStorage недоступен */
  }
  listeners.forEach((l) => l());
}

function toggle(id: number) {
  ids = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  emit();
}

export function useFavorites() {
  const current = useSyncExternalStore(subscribe, () => ids);
  return { ids: current, has: (id: number) => current.includes(id), toggle };
}
