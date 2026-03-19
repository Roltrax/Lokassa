// CategoryService.java
package com.store.manageDB.services;

import com.store.manageDB.models.CategoryModel;
import com.store.manageDB.repositories.ICategoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryService {

    private final ICategoryRepository categoryRepository;

    public CategoryService(ICategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public CategoryModel save(CategoryModel category) {
        return categoryRepository.save(category);
    }

    public List<CategoryModel> findAll() {
        return categoryRepository.findAll();
    }

    public CategoryModel findByNombre(String nombre) {
        return categoryRepository.findByNombre(nombre);
    }
}

