package com.store.manageDB.controller;

import com.store.manageDB.models.ProductModel;
import com.store.manageDB.services.ProductService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/productos")
@CrossOrigin(origins = "*") // 👈 permite conexión desde el frontend
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @PostMapping
    public ResponseEntity<ProductModel> agregarProducto(@Valid @RequestBody ProductModel producto) {
        return ResponseEntity.ok(productService.save(producto));
    }

    @GetMapping
    public ResponseEntity<List<ProductModel>> listarProductos() {
        return ResponseEntity.ok(productService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProductModel> obtenerProducto(@PathVariable Long id) {
        return productService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProductModel> actualizarProducto(@PathVariable Long id, @Valid @RequestBody ProductModel producto) {
        return productService.findById(id)
                .map(p -> {
                    producto.setId(id);
                    return ResponseEntity.ok(productService.save(producto));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarProducto(@PathVariable Long id) {
        productService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/filtrar/categoria/{categoria}")
    public ResponseEntity<List<ProductModel>> filtrarPorCategoria(@PathVariable String categoria) {
        return ResponseEntity.ok(productService.filterByCategoria(categoria));
    }

    @GetMapping("/filtrar/estado/{estado}")
    public ResponseEntity<List<ProductModel>> filtrarPorEstado(@PathVariable String estado) {
        return ResponseEntity.ok(productService.filterByEstado(estado));
    }
}