package com.recipehub.backend.mapper;

import com.recipehub.backend.dto.*;
import com.recipehub.backend.entity.Recipe;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class RecipeMapperTest {
    @Test void mapsRequestToEntity() {
        var request = new RecipeRequest("Сырники", "Творожные сырники",
                "https://example.com/syrniki.jpg", 20, 3);
        Recipe result = RecipeMapper.toEntity(request);
        assertEquals("Сырники", result.getTitle());
        assertEquals("Творожные сырники", result.getDescription());
        assertEquals("https://example.com/syrniki.jpg", result.getImageUrl());
        assertEquals(20, result.getCookingTime());
        assertEquals(3, result.getServings());
        assertNull(result.getId());
    }

    @Test void mapsEntityToResponse() {
        Recipe recipe = new Recipe();
        recipe.setId(7L);
        recipe.setTitle("Борщ");
        recipe.setDescription("Свекольный суп");
        recipe.setImageUrl("https://example.com/borscht.jpg");
        recipe.setCookingTime(90);
        recipe.setServings(5);
        RecipeResponse result = RecipeMapper.toResponse(recipe);
        assertEquals(7L, result.id());
        assertEquals("Борщ", result.title());
        assertEquals("Свекольный суп", result.description());
        assertEquals("https://example.com/borscht.jpg", result.imageUrl());
        assertEquals(90, result.cookingTime());
        assertEquals(5, result.servings());
    }
}
