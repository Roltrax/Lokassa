package com.store.manageDB.controller;

import com.store.manageDB.models.CategoryModel;
import com.store.manageDB.services.CategoryService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/categorias")
@CrossOrigin(origins = "*") // 👈 permite peticiones desde el frontend
public class CategoryController {

    private final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    @PostMapping
    public ResponseEntity<CategoryModel> agregarCategoria(@Valid @RequestBody CategoryModel categoria) {
        return ResponseEntity.ok(categoryService.save(categoria));
    }

    @GetMapping
    public ResponseEntity<List<CategoryModel>> listarCategorias() {
        return ResponseEntity.ok(categoryService.findAll());
    }
}