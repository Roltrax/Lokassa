// IProductRepository.java
package com.store.manageDB.repositories;

import com.store.manageDB.models.ProductModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IProductRepository extends JpaRepository<ProductModel, Long> {
    List<ProductModel> findByCategoriaNombre(String nombreCategoria);
    List<ProductModel> findByEstado(String estado);
}
