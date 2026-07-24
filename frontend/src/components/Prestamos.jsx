import { useEffect, useMemo, useState } from "react";
import { librosApi, usuariosApi, prestamosApi } from "../api.js";
import Modal from "./Modal.jsx";
import ConfirmModal from "./ConfirmModal.jsx";
import { estaVencido } from "../utils.js";

export default function Prestamos() {
  const [prestamos, setPrestamos] = useState([]);
  const [libros, setLibros] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("TODOS");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [libroId, setLibroId] = useState("");
  const [usuarioId, setUsuarioId] = useState("");
  const [prestamoAEliminar, setPrestamoAEliminar] = useState(null);

  useEffect(() => {
    cargarTodo();
  }, []);

  async function cargarTodo() {
    setCargando(true);
    setError("");
    try {
      const [prestamoData, libroData, usuarioData] = await Promise.all([
        prestamosApi.listar(),
        librosApi.listar(),
        usuariosApi.listar()
      ]);
      setPrestamos(prestamoData);
      setLibros(libroData);
      setUsuarios(usuarioData);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  function abrirCreacion() {
    setLibroId("");
    setUsuarioId("");
    setError("");
    setModalAbierto(true);
  }

  async function registrarPrestamo(evento) {
    evento.preventDefault();
    setError("");
    try {
      await prestamosApi.crear(Number(libroId), Number(usuarioId));
      setModalAbierto(false);
      cargarTodo();
    } catch (err) {
      setError(err.message);
    }
  }

  async function devolver(id) {
    setError("");
    try {
      await prestamosApi.devolver(id);
      cargarTodo();
    } catch (err) {
      setError(err.message);
    }
  }

  async function renovar(id) {
    setError("");
    try {
      await prestamosApi.renovar(id);
      cargarTodo();
    } catch (err) {
      setError(err.message);
    }
  }

  async function confirmarEliminacion() {
    setError("");
    try {
      await prestamosApi.eliminar(prestamoAEliminar.id);
      setPrestamoAEliminar(null);
      cargarTodo();
    } catch (err) {
      setError(err.message);
      setPrestamoAEliminar(null);
    }
  }

  const librosDisponibles = libros.filter((libro) => libro.stock > 0);

  const prestamosFiltrados = useMemo(() => {
    if (filtroEstado === "TODOS") return prestamos;
    if (filtroEstado === "VENCIDO") return prestamos.filter(estaVencido);
    return prestamos.filter((prestamo) => prestamo.estado === filtroEstado);
  }, [prestamos, filtroEstado]);

  return (
    <div>
      <div className="contenido-header">
        <h1>Préstamos</h1>
        <p>Control de préstamos y devoluciones</p>
      </div>

      {error && <div className="mensaje-error">{error}</div>}

      <div className="panel">
        <div className="panel-header">
          <h2>Historial</h2>
          <button className="boton boton-primario" onClick={abrirCreacion}>+ Nuevo préstamo</button>
        </div>

        <div className="barra-herramientas">
          <select className="select-filtro" value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}>
            <option value="TODOS">Todos los estados</option>
            <option value="ACTIVO">Activos</option>
            <option value="VENCIDO">Vencidos</option>
            <option value="DEVUELTO">Devueltos</option>
          </select>
        </div>

        {cargando ? (
          <p className="vacio">Cargando préstamos...</p>
        ) : prestamosFiltrados.length === 0 ? (
          <p className="vacio">
            {prestamos.length === 0 ? "Todavía no hay préstamos registrados" : "Ningún préstamo coincide con el filtro"}
          </p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Libro</th>
                <th>Usuario</th>
                <th>Fecha préstamo</th>
                <th>Vence</th>
                <th>Estado</th>
                <th>Multa</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {prestamosFiltrados.map((prestamo) => (
                <tr key={prestamo.id}>
                  <td>{prestamo.libro.titulo}</td>
                  <td>{prestamo.usuario.nombre} {prestamo.usuario.apellido}</td>
                  <td>{prestamo.fechaPrestamo}</td>
                  <td>{prestamo.fechaVencimiento || "—"}</td>
                  <td>
                    {estaVencido(prestamo) ? (
                      <span className="badge badge-vencido">VENCIDO</span>
                    ) : (
                      <span className={`badge ${prestamo.estado === "ACTIVO" ? "badge-activo" : "badge-devuelto"}`}>
                        {prestamo.estado}
                      </span>
                    )}
                  </td>
                  <td>{prestamo.multa ? `S/ ${prestamo.multa.toFixed(2)}` : "—"}</td>
                  <td className="acciones">
                    {prestamo.estado === "ACTIVO" && !estaVencido(prestamo) && !prestamo.renovado && (
                      <button className="boton-texto" onClick={() => renovar(prestamo.id)}>Renovar</button>
                    )}
                    {prestamo.estado === "ACTIVO" && (
                      <button className="boton-texto" onClick={() => devolver(prestamo.id)}>Devolver</button>
                    )}
                    <button className="boton-texto" onClick={() => setPrestamoAEliminar(prestamo)}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modalAbierto && (
        <Modal titulo="Nuevo préstamo" onCerrar={() => setModalAbierto(false)}>
          <form onSubmit={registrarPrestamo}>
            <div className="campo">
              <label>Libro</label>
              <select value={libroId} onChange={(e) => setLibroId(e.target.value)} required>
                <option value="" disabled>Selecciona un libro</option>
                {librosDisponibles.map((libro) => (
                  <option key={libro.id} value={libro.id}>{libro.titulo} (stock: {libro.stock})</option>
                ))}
              </select>
            </div>
            <div className="campo">
              <label>Usuario</label>
              <select value={usuarioId} onChange={(e) => setUsuarioId(e.target.value)} required>
                <option value="" disabled>Selecciona un usuario</option>
                {usuarios.map((usuario) => (
                  <option key={usuario.id} value={usuario.id}>{usuario.nombre} {usuario.apellido}</option>
                ))}
              </select>
            </div>
            <div className="modal-acciones">
              <button type="button" className="boton boton-secundario" onClick={() => setModalAbierto(false)}>Cancelar</button>
              <button type="submit" className="boton boton-primario">Registrar</button>
            </div>
          </form>
        </Modal>
      )}

      {prestamoAEliminar && (
        <ConfirmModal
          titulo="Eliminar préstamo"
          mensaje={`¿Seguro que quieres eliminar el préstamo de "${prestamoAEliminar.libro.titulo}"?`}
          onConfirmar={confirmarEliminacion}
          onCancelar={() => setPrestamoAEliminar(null)}
        />
      )}
    </div>
  );
}
