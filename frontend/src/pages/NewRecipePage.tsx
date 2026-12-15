import { Link, useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api, ApiError } from '../api';
import RecipeForm from '../components/RecipeForm';

export default function NewRecipePage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const create = useMutation({
    mutationFn: api.createRecipe,
    onSuccess: async (recipe) => {
      await queryClient.invalidateQueries({ queryKey: ['recipes'] });
      navigate(`/recipes/${recipe.id}`);
    },
  });

  const apiError = create.error instanceof ApiError ? create.error : null;

  return (
    <div className="narrow">
      <Link to="/" className="back">
        ← Все рецепты
      </Link>
      <h1 className="title">Новый рецепт</h1>
      <RecipeForm
        onSubmit={(data) => create.mutate(data)}
        pending={create.isPending}
        serverErrors={apiError?.fieldErrors}
        formError={create.error && !Object.keys(apiError?.fieldErrors ?? {}).length ? create.error.message : undefined}
      />
    </div>
  );
}
