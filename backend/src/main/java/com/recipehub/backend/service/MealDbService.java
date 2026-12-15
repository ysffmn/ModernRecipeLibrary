package com.recipehub.backend.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class MealDbService {

    private final RestClient restClient = RestClient.create(
            "https://www.themealdb.com/api/json/v1/1"
    );

    public String searchRecipes(String query) {
        return restClient.get()
                .uri("/search.php?s={query}", query)
                .retrieve()
                .body(String.class);
    }

    public String getRecipeById(String id) {
        return restClient.get()
                .uri("/lookup.php?i={id}", id)
                .retrieve()
                .body(String.class);
    }

    public String getRandomRecipe() {
        return restClient.get()
                .uri("/random.php")
                .retrieve()
                .body(String.class);
    }

    public String getCategories() {
        return restClient.get()
                .uri("/categories.php")
                .retrieve()
                .body(String.class);
    }
}
