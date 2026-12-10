package com.recipehub.backend.dto;

public record RecipeResponse(
        Long id,
        String title,
        String description,
        String imageUrl,
        Integer cookingTime,
        Integer servings
) {
}