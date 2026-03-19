import React from "react";

const ProductList = ({ productos }) => {
  return (
    <div>
      <h2>Lista de Productos</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Talla</th>
            <th>Color</th>
            <th>Estado</th>
            <th>Existencia</th>
            <th>Descripción</th>
            <th>Categoría</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((prod) => (
            <tr key={prod.id}>
              <td>{prod.nombre}</td>
              <td>{prod.tallas}</td>
              <td>{prod.colores}</td>
              <td>{prod.estado}</td>
              <td>{prod.existencia}</td>
              <td>{prod.descripcion}</td>
              <td>{prod.categoria?.nombre}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductList;
