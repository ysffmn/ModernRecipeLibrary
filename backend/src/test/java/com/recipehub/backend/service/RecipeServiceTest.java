package com.recipehub.backend.service;

import com.recipehub.backend.dto.*;
import com.recipehub.backend.entity.Recipe;
import com.recipehub.backend.exception.ResourceNotFoundException;
import com.recipehub.backend.repository.RecipeRepository;
import org.junit.jupiter.api.*;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class RecipeServiceTest {
    @Mock RecipeRepository repository;
    @InjectMocks RecipeService service;
    Recipe recipe;

    @BeforeEach void setUp() {
        recipe = new Recipe();
        recipe.setId(1L);
        recipe.setTitle("Паста Карбонара");
        recipe.setDescription("Паста с беконом и сыром");
        recipe.setImageUrl("https://example.com/carbonara.jpg");
        recipe.setCookingTime(25);
        recipe.setServings(2);
    }

    @Test void getAllReturnsRecipes() {
        when(repository.findAll()).thenReturn(List.of(recipe));
        var result = service.getAllRecipes();
        assertEquals(1, result.size());
        assertEquals("Паста Карбонара", result.get(0).title());
    }

    @Test void getAllReturnsEmptyList() {
        when(repository.findAll()).thenReturn(List.of());
        assertTrue(service.getAllRecipes().isEmpty());
    }

    @Test void getByIdReturnsRecipe() {
        when(repository.findById(1L)).thenReturn(Optional.of(recipe));
        assertEquals("Паста Карбонара", service.getRecipeById(1L).title());
    }

    @Test void getByIdThrowsWhenMissing() {
        when(repository.findById(999L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> service.getRecipeById(999L));
    }

    @Test void createSavesRecipe() {
        var request = new RecipeRequest("Сырники", "Творожные сырники",
                "https://example.com/syrniki.jpg", 20, 3);
        when(repository.save(any(Recipe.class))).thenAnswer(inv -> {
            Recipe saved = inv.getArgument(0);
            saved.setId(10L);
            return saved;
        });
        var result = service.createRecipe(request);
        assertEquals(10L, result.id());
        assertEquals("Сырники", result.title());
        verify(repository).save(any(Recipe.class));
    }

    @Test void deleteRemovesExistingRecipe() {
        when(repository.existsById(1L)).thenReturn(true);
        service.deleteRecipe(1L);
        verify(repository).deleteById(1L);
    }

    @Test void deleteThrowsWhenMissing() {
        when(repository.existsById(999L)).thenReturn(false);
        assertThrows(ResourceNotFoundException.class, () -> service.deleteRecipe(999L));
        verify(repository, never()).deleteById(999L);
    }
}
