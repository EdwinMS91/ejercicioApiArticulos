

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Articulo from "./Articulo";
import CrearArticulo from "./CrearArticulo";
import Actualizar from "./Actualizar";


function App() {
return (
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Articulo />} />
      <Route path="/crear" element={<CrearArticulo />} />
      <Route path="/actualizar/:id" element={<Actualizar />} />
    </Routes>
  </BrowserRouter>
);
}


export default App;
