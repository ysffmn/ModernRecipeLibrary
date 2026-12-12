package com.recipehub.backend.service;

import com.recipehub.backend.dto.RecipeRequest;
import com.recipehub.backend.dto.RecipeResponse;
import com.recipehub.backend.entity.Recipe;
import com.recipehub.backend.exception.ResourceNotFoundException;
import com.recipehub.backend.mapper.RecipeMapper;
import com.recipehub.backend.repository.RecipeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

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

    public RecipeResponse getRecipeById(Long id) {
        Recipe recipe = recipeRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Рецепт с ID " + id + " не найден"
                        )
                );

        return RecipeMapper.toResponse(recipe);
    }

    public RecipeResponse createRecipe(RecipeRequest request) {
        Recipe recipe = RecipeMapper.toEntity(request);

        Recipe savedRecipe = recipeRepository.save(recipe);

        return RecipeMapper.toResponse(savedRecipe);
    }

    public void deleteRecipe(Long id) {
        if (!recipeRepository.existsById(id)) {
            throw new ResourceNotFoundException(
                    "Рецепт с ID " + id + " не найден"
            );
        }

        recipeRepository.deleteById(id);
    }
}