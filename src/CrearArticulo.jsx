
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CrearArticulo() {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [categoria, setCategoria] = useState("");
  const [estado, setEstado] = useState(true);

  const navigate = useNavigate();

  const crearArticulo = async (e) => {
    e.preventDefault();

    const nuevoArticulo = {
      nombre,
      descripcion,
      precio: Number(precio),
      stock: Number(stock),
      categoria,
      estado
    };

    const res = await fetch(
      "https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/articulo",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
          Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
          Prefer: "return=representation"
        },
        body: JSON.stringify(nuevoArticulo)
      }
    );

    const data = await res.json();
    console.log("CREADO:", data);

    // redirigir después de crear
    navigate("/");
    window.location.reload();
  };

  return (
    <div>
      <h1>Crear Artículo</h1>

      <form onSubmit={crearArticulo}>
        <input
          type="text"
          placeholder="Nombre"
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Descripción"
          onChange={(e) => setDescripcion(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Precio"
          onChange={(e) => setPrecio(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Stock"
          onChange={(e) => setStock(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Categoría"
          onChange={(e) => setCategoria(e.target.value)}
        />

        <select onChange={(e) => setEstado(e.target.value === "true")}>
          <option value="true">Activo</option>
          <option value="false">Inactivo</option>
        </select>

        <button type="submit">Guardar</button>
      </form>
    </div>
  );
}

export default CrearArticulo;

