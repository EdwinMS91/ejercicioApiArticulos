import { useState } from "react";

function Actualizar() {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [categoria, setCategoria] = useState("");
  const [estado, setEstado] = useState("");

  const actualizarArticulo = async (e) => {
    e.preventDefault();

    const articuloActualizado = {
      nombre,
      descripcion,
      precio,
      stock,
      categoria,
      estado
    };

    const URL = "https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/articulo";

    await fetch(`${URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
        Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998"
      },
      body: JSON.stringify(articuloActualizado)
    });
  };

  return (
    <div>
      <h1>Actualizar Artículo</h1>

      <form onSubmit={actualizarArticulo}>
        <input type="text" placeholder="Nombre" onChange={(e) => setNombre(e.target.value)} />
        <input type="text" placeholder="Descripción" onChange={(e) => setDescripcion(e.target.value)} />
        <input type="number" placeholder="Precio" onChange={(e) => setPrecio(e.target.value)} />
        <input type="number" placeholder="Stock" onChange={(e) => setStock(e.target.value)} />
        <input type="text" placeholder="Categoría" onChange={(e) => setCategoria(e.target.value)} />
        <input type="text" placeholder="Estado" onChange={(e) => setEstado(e.target.value)} />

        <button type="submit">Actualizar</button>
      </form>
    </div>
  );
}

export default Actualizar;
