package com.recipehub.backend;

import org.springframework.jdbc.core.JdbcTemplate;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;

import java.util.UUID;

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
    void userCanSaveReopenFindAndDeleteRecipe() throws Exception {
        var mvc = MockMvcBuilders.webAppContextSetup(context).build();
        var title = "Recipe-" + UUID.randomUUID();
        var body = """
                {"title":"%s","description":"Mix and bake","cookingTime":20,"servings":3}
                """.formatted(title);

        var created = mvc.perform(post("/api/recipes")
                        .contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.title").value(title));

        // Read the stored ID independently from PostgreSQL, bypassing the JPA cache.
        entityManager.flush();
        entityManager.clear();
        long id = jdbc.queryForObject("SELECT id FROM recipes WHERE title = ?", Long.class, title);
        created.andExpect(jsonPath("$.id").value(org.hamcrest.Matchers.equalTo(id), Long.class));
        mvc.perform(get("/api/recipes/{id}", id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value(title))
                .andExpect(jsonPath("$.description").value("Mix and bake"))
                .andExpect(jsonPath("$.cookingTime").value(20))
                .andExpect(jsonPath("$.servings").value(3));
        mvc.perform(get("/api/recipes"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[*].title", hasItem(title)));

        mvc.perform(delete("/api/recipes/{id}", id))
                .andExpect(status().isNoContent());
        entityManager.flush();
        entityManager.clear();
        long remaining = jdbc.queryForObject("SELECT count(*) FROM recipes WHERE id = ?", Long.class, id);
        assertEquals(0L, remaining);
        mvc.perform(get("/api/recipes/{id}", id))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.error").exists());
    }
}
