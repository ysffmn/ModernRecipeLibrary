import com.recipehub.backend.dto.RecipeResponse;
import com.recipehub.backend.entity.Recipe;
import com.recipehub.backend.mapper.RecipeMapper;
import com.recipehub.backend.repository.RecipeRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RecipeService {

    private final RecipeRepository recipeRepository;

    public RecipeService(RecipeRepository recipeRepository) {
        this.recipeRepository = recipeRepository;
    }

    public List<RecipeResponse> getAllRecipes() {
        return recipeRepository.findAll()
                .stream()
                .map(RecipeMapper::toResponse)
                .toList();
    }

    public Optional<RecipeResponse> getRecipeById(Long id) {
        return recipeRepository.findById(id)
                .map(RecipeMapper::toResponse);
    }

    public Recipe saveRecipe(Recipe recipe) {
        return recipeRepository.save(recipe);
    }

    public void deleteRecipe(Long id) {
        recipeRepository.deleteById(id);
    }
}