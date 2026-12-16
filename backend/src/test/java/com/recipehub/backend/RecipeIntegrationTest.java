package com.recipehub.backend;

import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;

import java.util.UUID;

import static org.hamcrest.Matchers.equalTo;
import static org.hamcrest.Matchers.hasItem;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@Transactional
class RecipeIntegrationTest {
    @Autowired WebApplicationContext context;
    @Autowired EntityManager entityManager;
    @Autowired JdbcTemplate jdbc;

    @Test
    void recipeLifecycle() throws Exception {
        MockMvc api = MockMvcBuilders.webAppContextSetup(context).build();
        String title = "Pancakes " + UUID.randomUUID();

        long id = createRecipe(api, title);
        checkRecipeDetails(api, id, title);
        checkRecipeInCatalog(api, title);
        deleteRecipeAndCheckRemoval(api, id);
    }

    private long createRecipe(MockMvc api, String title) throws Exception {
        String recipe = """
                {
                    "title": "%s",
                    "description": "Mix and bake",
                    "cookingTime": 20,
                    "servings": 3
                }
                """.formatted(title);

        var response = api.perform(post("/api/recipes")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(recipe))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.title").value(title))
                .andExpect(jsonPath("$.id").isNumber());

        entityManager.flush();
        entityManager.clear();

        String sql = "SELECT id FROM recipes WHERE title = ?";
        long id = jdbc.queryForObject(sql, Long.class, title);
        response.andExpect(jsonPath("$.id").value(equalTo(id), Long.class));
        return id;
    }

    private void checkRecipeDetails(MockMvc api, long id, String title) throws Exception {
        api.perform(get("/api/recipes/{id}", id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value(title))
                .andExpect(jsonPath("$.description").value("Mix and bake"))
                .andExpect(jsonPath("$.cookingTime").value(20))
                .andExpect(jsonPath("$.servings").value(3));
    }

    private void checkRecipeInCatalog(MockMvc api, String title) throws Exception {
        api.perform(get("/api/recipes"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[*].title", hasItem(title)));
    }

    private void deleteRecipeAndCheckRemoval(MockMvc api, long id) throws Exception {
        api.perform(delete("/api/recipes/{id}", id))
                .andExpect(status().isNoContent());

        entityManager.flush();
        entityManager.clear();

        String sql = "SELECT count(*) FROM recipes WHERE id = ?";
        long remaining = jdbc.queryForObject(sql, Long.class, id);
        assertEquals(0L, remaining);

        api.perform(get("/api/recipes/{id}", id))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.error").exists());
    }
}
