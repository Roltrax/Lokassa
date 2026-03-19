// ProductService.java
package com.store.manageDB.services;

import com.store.manageDB.models.ProductModel;
import com.store.manageDB.repositories.IProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    private final IProductRepository productRepository;

    public ProductService(IProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public ProductModel save(ProductModel product) {
        return productRepository.save(product);
    }

    public List<ProductModel> findAll() {
        return productRepository.findAll();
    }

    public Optional<ProductModel> findById(Long id) {
        return productRepository.findById(id);
    }

    public void delete(Long id) {
        productRepository.deleteById(id);
    }

    public List<ProductModel> filterByCategoria(String categoria) {
        return productRepository.findByCategoriaNombre(categoria);
    }

    public List<ProductModel> filterByEstado(String estado) {
        return productRepository.findByEstado(estado);
    }
}
