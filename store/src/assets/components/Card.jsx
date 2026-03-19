import React, { useState, useEffect } from "react";
import ProductList from "./ProductList"; // importa el componente separado

const Card = ({ setProductos, productos }) => {
  // Estados para producto
  const [nombre, setNombre] = useState("");
  const [talla, setTalla] = useState("");
  const [color, setColor] = useState("");
  const [estado, setEstado] = useState("disponible");
  const [existencia, setExistencia] = useState(0);
  const [descripcion, setDescripcion] = useState("");
  const [categoria, setCategoria] = useState(""); 
  const [categorias, setCategorias] = useState([]); 

  // Estados para categoría
  const [nuevaCategoria, setNuevaCategoria] = useState("");
  const [descripcionCategoria, setDescripcionCategoria] = useState(""); // ✅ agregado


  // Cargar categorías y productos al montar el componente
  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const response = await fetch("http://localhost:8081/categorias");
        if (response.ok) {
          const data = await response.json();
          setCategorias(data);
        }
      } catch (error) {
        console.error("Error al cargar categorías:", error);
      }
    };

    const fetchProductos = async () => {
      try {
        const response = await fetch("http://localhost:8081/productos");
        if (response.ok) {
          const data = await response.json();
          setProductos(data);
        }
      } catch (error) {
        console.error("Error al cargar productos:", error);
      }
    };

    fetchCategorias();
    fetchProductos();
  }, []);

  // Enviar producto
  const handleSubmitProducto = async (e) => {
    e.preventDefault();

    const producto = {
      nombre,
      tallas: talla,
      colores: color,
      estado,
      existencia,
      descripcion,
      categoria: { id: categoria }
    };

    try {
      const response = await fetch("http://localhost:8081/productos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(producto),
      });

      if (response.ok) {
        alert("Producto agregado correctamente ✅");
        setNombre("");
        setTalla("");
        setColor("");
        setEstado("disponible");
        setExistencia(0);
        setDescripcion("");
        setCategoria("");
        const data = await response.json();
        setProductos([...productos, data]);
      } else {
        alert("Error al agregar producto ❌");
      }
    } catch (error) {
      console.error("Error en la petición:", error);
    }
  };

  // Enviar categoría
  const handleSubmitCategoria = async (e) => {
    e.preventDefault();

    const nuevaCat = { nombre: nuevaCategoria };

    try {
      const response = await fetch("http://localhost:8081/categorias", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevaCat),
      });

      if (response.ok) {
        alert("Categoría agregada correctamente ✅");
        setNuevaCategoria("");
        const data = await response.json();
        setCategorias([...categorias, data]);
      } else {
        alert("Error al agregar categoría ❌");
      }
    } catch (error) {
      console.error("Error en la petición:", error);
    }
  };

  return (
    <>
      <h1>LOKASSA</h1>

      {/* Formulario de producto */}
      <h2>Agregar Producto</h2>
      <form onSubmit={handleSubmitProducto}>
        <input type="text" placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
        <input type="text" placeholder="Talla" value={talla} onChange={(e) => setTalla(e.target.value)} />
        <input type="text" placeholder="Color" value={color} onChange={(e) => setColor(e.target.value)} />
        <select value={estado} onChange={(e) => setEstado(e.target.value)}>
          <option value="disponible">Disponible</option>
          <option value="agotado">Agotado</option>
        </select>
        <input type="number" placeholder="Existencia" value={existencia} onChange={(e) => setExistencia(e.target.value)} />
        <input type="text" placeholder="Descripción" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="">Seleccione categoría</option>
          {categorias.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.nombre}</option>
          ))}
        </select>
        <button type="submit">Agregar Producto</button>
      </form>

      {/* Formulario de categoría */}
      <h2>Agregar Categoría</h2>
      <form onSubmit={handleSubmitCategoria}>
        <input type="text" placeholder="Nombre de la categoría" value={nuevaCategoria} onChange={(e) => setNuevaCategoria(e.target.value)} />
        <input type="text" placeholder="Descripción de la categoría" value={descripcionCategoria} onChange={(e) => setDescripcionCategoria(e.target.value)} />
        <button type="submit">Agregar Categoría</button>
      </form>

      
    </>
  );
};

export default Card;