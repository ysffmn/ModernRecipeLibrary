package com.recipehub.backend.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.recipehub.backend.dto.*;
import com.recipehub.backend.service.RecipeService;
import org.junit.jupiter.api.*;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import java.util.List;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@ExtendWith(MockitoExtension.class)
class RecipeControllerTest {
    @Mock RecipeService service;
    MockMvc mvc;
    ObjectMapper mapper;

    @BeforeEach void setUp() {
        mvc = MockMvcBuilders.standaloneSetup(new RecipeController(service)).build();
        mapper = new ObjectMapper();
    }

    @Test void getAllReturnsJsonArray() throws Exception {
        when(service.getAllRecipes()).thenReturn(List.of(
                new RecipeResponse(1L, "Борщ", "Свекольный суп", "https://example.com/borscht.jpg", 90, 5)));
        mvc.perform(get("/api/recipes"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].title").value("Борщ"));
    }

    @Test void getByIdReturnsJson() throws Exception {
        when(service.getRecipeById(1L)).thenReturn(
                new RecipeResponse(1L, "Борщ", "Свекольный суп", null, 90, 5));
        mvc.perform(get("/api/recipes/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Борщ"));
    }

    @Test void createReturns201() throws Exception {
        var request = new RecipeRequest("Сырники", "Творожные сырники",
                "https://example.com/syrniki.jpg", 20, 3);
        when(service.createRecipe(any(RecipeRequest.class))).thenReturn(
                new RecipeResponse(5L, "Сырники", "Творожные сырники",
                        "https://example.com/syrniki.jpg", 20, 3));
        mvc.perform(post("/api/recipes").contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(5))
                .andExpect(jsonPath("$.title").value("Сырники"));
    }

    @Test void deleteReturns204() throws Exception {
        mvc.perform(delete("/api/recipes/5")).andExpect(status().isNoContent());
        verify(service).deleteRecipe(5L);
    }
}
