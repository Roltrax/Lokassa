// ICategoryRepository.java
package com.store.manageDB.repositories;

import com.store.manageDB.models.CategoryModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ICategoryRepository extends JpaRepository<CategoryModel, Long> {
    CategoryModel findByNombre(String nombre);
}
