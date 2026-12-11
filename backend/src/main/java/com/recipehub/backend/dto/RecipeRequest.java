package com.recipehub.backend.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RecipeRequest(

        @NotBlank(message = "Название рецепта обязательно")
        @Size(max = 150, message = "Название не должно превышать 150 символов")
        String title,

        String description,

        String imageUrl,

        @Min(value = 1, message = "Время приготовления должно быть больше 0")
        Integer cookingTime,

        @Min(value = 1, message = "Количество порций должно быть больше 0")
        Integer servings

) {
}