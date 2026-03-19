// ProductModel.java
package com.store.manageDB.models;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "products")
public class ProductModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "El nombre es obligatorio")
    private String nombre;

    @ManyToOne
    @JoinColumn(name = "categoria_id", nullable = false)
    private CategoryModel categoria;

    @NotBlank(message = "Las tallas son obligatorias")
    private String tallas;

    @NotBlank(message = "Los colores son obligatorios")
    private String colores;

    @NotBlank(message = "El estado es obligatorio")
    private String estado; // Disponible / Agotado

    @NotNull(message = "La existencia es obligatoria")
    private Integer existencia;

    @NotBlank(message = "La descripción es obligatoria")
    private String descripcion;

    // Getters y Setters
    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }
    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public CategoryModel getCategoria() {
        return categoria;
    }
    public void setCategoria(CategoryModel categoria) {
        this.categoria = categoria;
    }

    public String getTallas() {
        return tallas;
    }
    public void setTallas(String tallas) {
        this.tallas = tallas;
    }

    public String getColores() {
        return colores;
    }
    public void setColores(String colores) {
        this.colores = colores;
    }

    public String getEstado() {
        return estado;
    }
    public void setEstado(String estado) {
        this.estado = estado;
    }

    public Integer getExistencia() {
        return existencia;
    }
    public void setExistencia(Integer existencia) {
        this.existencia = existencia;
    }

    public String getDescripcion() {
        return descripcion;
    }
    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }
}
