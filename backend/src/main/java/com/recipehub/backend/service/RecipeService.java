package com.recipehub.backend.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.recipehub.backend.dto.RecipeRequest;
import com.recipehub.backend.dto.RecipeResponse;
import com.recipehub.backend.entity.Recipe;
import com.recipehub.backend.mapper.RecipeMapper;
import com.recipehub.backend.repository.RecipeRepository;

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

    public RecipeResponse createRecipe(RecipeRequest request) {
        Recipe recipe = RecipeMapper.toEntity(request);

        Recipe savedRecipe = recipeRepository.save(recipe);

        return RecipeMapper.toResponse(savedRecipe);
    }

    public void deleteRecipe(Long id) {
        recipeRepository.deleteById(id);
    }
}