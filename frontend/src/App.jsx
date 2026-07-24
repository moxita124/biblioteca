import { useState } from "react";
import Dashboard from "./components/Dashboard.jsx";
import Libros from "./components/Libros.jsx";
import Usuarios from "./components/Usuarios.jsx";
import Prestamos from "./components/Prestamos.jsx";
import Acerca from "./components/Acerca.jsx";
import { IconLibrary, IconOverview, IconBook, IconUser, IconExchange, IconInfo } from "./components/Icons.jsx";

const VISTAS = [
  { clave: "dashboard", etiqueta: "Resumen", Icono: IconOverview },
  { clave: "libros", etiqueta: "Libros", Icono: IconBook },
  { clave: "usuarios", etiqueta: "Usuarios", Icono: IconUser },
  { clave: "prestamos", etiqueta: "Préstamos", Icono: IconExchange },
  { clave: "acerca", etiqueta: "Acerca de", Icono: IconInfo }
];

export default function App() {
  const [vistaActiva, setVistaActiva] = useState("dashboard");

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-titulo">
          <IconLibrary style={{ marginRight: 8, verticalAlign: "-4px" }} />
          Biblioteca
        </div>
        <div className="sidebar-subtitulo">Sistema de gestión</div>
        {VISTAS.map((vista) => (
          <button
            key={vista.clave}
            className={`sidebar-boton ${vistaActiva === vista.clave ? "activo" : ""}`}
            onClick={() => setVistaActiva(vista.clave)}
          >
            <vista.Icono />
            <span>{vista.etiqueta}</span>
          </button>
        ))}
      </aside>

      <main className="contenido">
        {vistaActiva === "dashboard" && <Dashboard />}
        {vistaActiva === "libros" && <Libros />}
        {vistaActiva === "usuarios" && <Usuarios />}
        {vistaActiva === "prestamos" && <Prestamos />}
        {vistaActiva === "acerca" && <Acerca />}
      </main>
    </div>
  );
}
