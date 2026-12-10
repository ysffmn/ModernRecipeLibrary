package com.recipehub.backend.mapper;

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
}