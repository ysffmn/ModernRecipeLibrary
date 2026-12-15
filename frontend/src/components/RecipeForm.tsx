import { useState } from 'react';
import type { RecipeInput } from '../types';

interface Props {
  onSubmit: (data: RecipeInput) => void;
  pending: boolean;
  /** Ошибки валидации, пришедшие с бэкенда: { поле: сообщение } */
  serverErrors?: Record<string, string>;
  formError?: string;
}

export default function RecipeForm({ onSubmit, pending, serverErrors = {}, formError }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [cookingTime, setCookingTime] = useState('');
  const [servings, setServings] = useState('');
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});

  const errors = { ...serverErrors, ...clientErrors };

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    const time = cookingTime.trim() === '' ? null : Number(cookingTime);
    const portions = servings.trim() === '' ? null : Number(servings);

    if (!title.trim()) next.title = 'Название рецепта обязательно';
    else if (title.length > 150) next.title = 'Название не должно превышать 150 символов';
    if (time !== null && (!Number.isInteger(time) || time < 1))
      next.cookingTime = 'Время приготовления должно быть целым числом больше 0';
    if (portions !== null && (!Number.isInteger(portions) || portions < 1))
      next.servings = 'Количество порций должно быть целым числом больше 0';

    setClientErrors(next);
    if (Object.keys(next).length) return;

    onSubmit({
      title: title.trim(),
      description: description.trim() || null,
      imageUrl: imageUrl.trim() || null,
      cookingTime: time,
      servings: portions,
    });
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Field label="Название" error={errors.title} required>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={150}
          placeholder="Например, борщ с говядиной"
          aria-invalid={!!errors.title}
        />
      </Field>

      <Field label="Описание" error={errors.description}>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={6}
          placeholder="Ингредиенты, шаги приготовления, заметки"
        />
      </Field>

      <Field label="Ссылка на фото" error={errors.imageUrl}>
        <input
          type="url"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="https://…"
        />
      </Field>

      <div className="form__row">
        <Field label="Время приготовления, мин" error={errors.cookingTime}>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            value={cookingTime}
            onChange={(e) => setCookingTime(e.target.value)}
            aria-invalid={!!errors.cookingTime}
          />
        </Field>
        <Field label="Порции" error={errors.servings}>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            value={servings}
            onChange={(e) => setServings(e.target.value)}
            aria-invalid={!!errors.servings}
          />
        </Field>
      </div>

      {formError && (
        <p className="form__error" role="alert">
          {formError}
        </p>
      )}

      <button type="submit" className="btn btn--primary" disabled={pending}>
        {pending ? 'Сохраняем…' : 'Сохранить рецепт'}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="field">
      <span className="field__label">
        {label}
        {required && <span className="field__req"> *</span>}
      </span>
      {children}
      {error && <span className="field__error">{error}</span>}
    </label>
  );
}
