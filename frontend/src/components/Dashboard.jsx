import { useEffect, useMemo, useState } from "react";
import { librosApi, usuariosApi, prestamosApi } from "../api.js";
import { IconBook, IconUser, IconExchange, IconCheck, IconAlert } from "./Icons.jsx";
import { estaVencido } from "../utils.js";
import BarChart from "./BarChart.jsx";

export default function Dashboard() {
  const [libros, setLibros] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [prestamos, setPrestamos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    cargarDatos();
  }, []);

  async function cargarDatos() {
    setCargando(true);
    setError("");
    try {
      const [libroData, usuarioData, prestamoData] = await Promise.all([
        librosApi.listar(),
        usuariosApi.listar(),
        prestamosApi.listar()
      ]);
      setLibros(libroData);
      setUsuarios(usuarioData);
      setPrestamos(prestamoData);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  const prestamosActivos = prestamos.filter((prestamo) => prestamo.estado === "ACTIVO").length;
  const prestamosDevueltos = prestamos.filter((prestamo) => prestamo.estado === "DEVUELTO").length;
  const prestamosVencidos = prestamos.filter(estaVencido).length;

  const tarjetas = [
    { Icono: IconBook, numero: libros.length, label: "Libros registrados" },
    { Icono: IconUser, numero: usuarios.length, label: "Usuarios registrados" },
    { Icono: IconExchange, numero: prestamosActivos, label: "Préstamos activos" },
    { Icono: IconCheck, numero: prestamosDevueltos, label: "Préstamos devueltos" }
  ];

  const librosMasPrestados = useMemo(() => {
    const conteo = new Map();
    prestamos.forEach((prestamo) => {
      const titulo = prestamo.libro.titulo;
      conteo.set(titulo, (conteo.get(titulo) || 0) + 1);
    });
    return Array.from(conteo.entries())
      .map(([etiqueta, valor]) => ({ etiqueta, valor }))
      .sort((a, b) => b.valor - a.valor)
      .slice(0, 5);
  }, [prestamos]);

  return (
    <div>
      <div className="contenido-header">
        <h1>Resumen general</h1>
        <p>Un vistazo rápido a tu biblioteca</p>
      </div>

      {error && <div className="mensaje-error">{error}</div>}

      {!cargando && prestamosVencidos > 0 && (
        <div className="alerta-vencidos">
          <IconAlert width={20} height={20} />
          <span>
            Tienes {prestamosVencidos} préstamo{prestamosVencidos > 1 ? "s" : ""} vencido{prestamosVencidos > 1 ? "s" : ""} sin devolver
          </span>
        </div>
      )}

      {cargando ? (
        <p className="vacio">Cargando información...</p>
      ) : (
        <>
          <div className="tarjetas">
            {tarjetas.map((tarjeta) => (
              <div className="tarjeta" key={tarjeta.label}>
                <div className="tarjeta-icono"><tarjeta.Icono width={22} height={22} /></div>
                <p className="tarjeta-numero">{tarjeta.numero}</p>
                <p className="tarjeta-label">{tarjeta.label}</p>
              </div>
            ))}
          </div>

          <div className="panel">
            <div className="panel-header">
              <h2>Libros más prestados</h2>
            </div>
            <BarChart datos={librosMasPrestados} />
          </div>
        </>
      )}
    </div>
  );
}
