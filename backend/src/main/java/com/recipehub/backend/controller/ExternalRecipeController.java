package com.recipehub.backend.controller;

import com.recipehub.backend.service.MealDbService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/external/recipes")
public class ExternalRecipeController {

    private final MealDbService mealDbService;

    public ExternalRecipeController(MealDbService mealDbService) {
        this.mealDbService = mealDbService;
    }

    @GetMapping("/search")
    public ResponseEntity<String> searchRecipes(@RequestParam String query) {
        return ResponseEntity.ok(mealDbService.searchRecipes(query));
    }

    @GetMapping("/details")
    public ResponseEntity<String> getRecipeById(@RequestParam String id) {
        return ResponseEntity.ok(mealDbService.getRecipeById(id));
    }

    @GetMapping("/random")
    public ResponseEntity<String> getRandomRecipe() {
        return ResponseEntity.ok(mealDbService.getRandomRecipe());
    }

    @GetMapping("/categories")
    public ResponseEntity<String> getCategories() {
        return ResponseEntity.ok(mealDbService.getCategories());
    }
}
