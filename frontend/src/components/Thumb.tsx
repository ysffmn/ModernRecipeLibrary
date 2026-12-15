import { useState } from 'react';
import type { Recipe } from '../types';

// Если у рецепта нет картинки (или она не загрузилась), показываем цветную плитку с первой буквой.
const TILES = [
  ['#A31F4B', '#FBE3EA'],
  ['#3F6B4F', '#E3F0E7'],
  ['#B07A06', '#FFF1CC'],
  ['#2F5D7C', '#DCEBF5'],
  ['#6B3F7A', '#EEDFF3'],
];

export default function Thumb({ recipe, large = false }: { recipe: Recipe; large?: boolean }) {
  const [failed, setFailed] = useState(false);
  const className = large ? 'thumb thumb--large' : 'thumb';

  if (recipe.imageUrl && !failed) {
    return (
      <div className={className}>
        <img src={recipe.imageUrl} alt={recipe.title} loading="lazy" onError={() => setFailed(true)} />
      </div>
    );
  }

  const [fg, bg] = TILES[recipe.id % TILES.length];
  return (
    <div className={className} style={{ background: bg, color: fg }} aria-hidden="true">
      <span className="thumb__letter">{recipe.title.trim().charAt(0).toUpperCase()}</span>
    </div>
  );
}
