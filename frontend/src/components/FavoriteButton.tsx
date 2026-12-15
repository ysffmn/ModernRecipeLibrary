import { useFavorites } from '../favorites';

export default function FavoriteButton({ id, withLabel = false }: { id: number; withLabel?: boolean }) {
  const { has, toggle } = useFavorites();
  const active = has(id);

  return (
    <button
      type="button"
      className={`fav ${active ? 'fav--on' : ''} ${withLabel ? 'fav--label' : ''}`}
      aria-pressed={active}
      aria-label={active ? 'Убрать из избранного' : 'Добавить в избранное'}
      onClick={(e) => {
        e.preventDefault();
        toggle(id);
      }}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path
          d="M12 20.5s-7.5-4.6-9.3-9.2C1.5 8 3.4 4.8 6.6 4.8c1.9 0 3.5 1 4.4 2.5h2c.9-1.5 2.5-2.5 4.4-2.5 3.2 0 5.1 3.2 3.9 6.5-1.8 4.6-9.3 9.2-9.3 9.2z"
          fill={active ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
      {withLabel && <span>{active ? 'В избранном' : 'В избранное'}</span>}
    </button>
  );
}
