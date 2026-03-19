import { useState, useEffect } from 'react';
import Card from './assets/components/card';
import ProductList from './assets/components/ProductList';
import './App.css';

function App() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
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

    fetchProductos();
  }, []);

  return (
    <div className="container">
      {/* Formularios arriba */}
      <div className="forms">
        <Card setProductos={setProductos} productos={productos} />
        {/* Aquí también puedes poner el formulario de categorías */}
      </div>

      {/* Lista de productos abajo */}
      <div className="table-section">
        <ProductList productos={productos} />
      </div>
    </div>
  );
}

export default App;
