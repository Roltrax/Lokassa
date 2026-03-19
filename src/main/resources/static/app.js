const API_URL = "http://localhost:8081";

// -----------------------------
// Formulario para agregar categoría
// -----------------------------
document.getElementById("formCategoria").addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));

  try {
    const response = await fetch(`${API_URL}/categorias`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre: data.nombre,
        descripcion: data.descripcion
      })
    });

    if (response.ok) {
      alert("Categoría agregada correctamente");
      cargarCategorias();
      e.target.reset();
    } else {
      const errorText = await response.text();
      console.error("Error al agregar categoría:", errorText);
      alert("Error al agregar categoría: " + errorText);
    }
  } catch (error) {
    console.error("Error de conexión:", error);
    alert("No se pudo conectar con el servidor");
  }
});


// -----------------------------
// Cargar categorías en el select
// -----------------------------
async function cargarCategorias() {
  try {
    const response = await fetch(`${API_URL}/categorias`);
    if (!response.ok) throw new Error("Error en la petición de categorías");

    const categorias = await response.json();
    const select = document.getElementById("selectCategoria");
    select.innerHTML = "";

    if (categorias.length === 0) {
      const option = document.createElement("option");
      option.value = "";
      option.textContent = "No hay categorías registradas";
      option.disabled = true;
      option.selected = true;
      select.appendChild(option);
      return;
    }

    const optionDefault = document.createElement("option");
    optionDefault.value = "";
    optionDefault.textContent = "Seleccione una categoría";
    optionDefault.disabled = true;
    optionDefault.selected = true;
    select.appendChild(optionDefault);

    categorias.forEach(cat => {
      const option = document.createElement("option");
      option.value = cat.id;
      option.textContent = cat.nombre;
      select.appendChild(option);
    });
  } catch (error) {
    console.error("Error cargando categorías:", error);
    alert("No se pudieron cargar las categorías");
  }
}

// -----------------------------
// Formulario para agregar producto
// -----------------------------
document.getElementById("formProducto").addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));

  // Ajustar categoría para que sea un objeto con id
  data.categoria = { id: data.categoria };

  try {
    const response = await fetch(`${API_URL}/productos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      alert("Producto agregado correctamente");
      cargarProductos();
      e.target.reset();
    } else {
      alert("Error al agregar producto");
    }
  } catch (error) {
    console.error("Error al agregar producto:", error);
    alert("No se pudo conectar con el servidor");
  }
});

// -----------------------------
// Cargar productos en la tabla
// -----------------------------
async function cargarProductos() {
  try {
    const response = await fetch(`${API_URL}/productos`);
    if (!response.ok) throw new Error("Error en la petición de productos");

    const productos = await response.json();
    const tbody = document.querySelector("#tablaProductos tbody");
    tbody.innerHTML = "";

    if (productos.length === 0) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 8;
      cell.textContent = "No hay productos registrados";
      row.appendChild(cell);
      tbody.appendChild(row);
      return;
    }

    productos.forEach(p => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${p.nombre}</td>
        <td>${p.categoria?.nombre || "Sin categoría"}</td>
        <td>${p.tallas}</td>
        <td>${p.colores}</td>
        <td>${p.estado}</td>
        <td>${p.existencia}</td>
        <td>${p.descripcion}</td>
        <td>
          <button class="eliminar" onclick="eliminarProducto(${p.id})">Eliminar</button>
        </td>
      `;
      tbody.appendChild(row);
    });
  } catch (error) {
    console.error("Error cargando productos:", error);
    alert("No se pudieron cargar los productos");
  }
}

// -----------------------------
// Eliminar producto
// -----------------------------
async function eliminarProducto(id) {
  if (confirm("¿Seguro que deseas eliminar este producto?")) {
    try {
      await fetch(`${API_URL}/productos/${id}`, { method: "DELETE" });
      cargarProductos();
    } catch (error) {
      console.error("Error eliminando producto:", error);
      alert("No se pudo eliminar el producto");
    }
  }
}

// -----------------------------
// Llamadas iniciales al cargar la página
// -----------------------------
cargarCategorias();
cargarProductos();

