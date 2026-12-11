package com.recipehub.backend.mapper;

import com.recipehub.backend.dto.RecipeRequest;
import com.recipehub.backend.dto.RecipeResponse;
import com.recipehub.backend.entity.Recipe;

public class RecipeMapper {

    public static RecipeResponse toResponse(Recipe recipe) {
        return new RecipeResponse(
                recipe.getId(),
                recipe.getTitle(),
                recipe.getDescription(),
                recipe.getImageUrl(),
                recipe.getCookingTime(),
                recipe.getServings()
        );
    }

    public static Recipe toEntity(RecipeRequest request) {
        Recipe recipe = new Recipe();

        recipe.setTitle(request.title());
        recipe.setDescription(request.description());
        recipe.setImageUrl(request.imageUrl());
        recipe.setCookingTime(request.cookingTime());
        recipe.setServings(request.servings());

        return recipe;
    }
}