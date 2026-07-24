import { useEffect, useMemo, useState } from "react";
import { usuariosApi, prestamosApi } from "../api.js";
import Modal from "./Modal.jsx";
import ConfirmModal from "./ConfirmModal.jsx";
import { IconSearch } from "./Icons.jsx";

const USUARIO_VACIO = { nombre: "", apellido: "", dni: "", correo: "", telefono: "" };

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [usuarioEditando, setUsuarioEditando] = useState(null);
  const [formulario, setFormulario] = useState(USUARIO_VACIO);
  const [usuarioAEliminar, setUsuarioAEliminar] = useState(null);
  const [buscandoDni, setBuscandoDni] = useState(false);
  const [errorReniec, setErrorReniec] = useState("");
  const [usuarioHistorial, setUsuarioHistorial] = useState(null);
  const [prestamosUsuario, setPrestamosUsuario] = useState([]);
  const [cargandoHistorial, setCargandoHistorial] = useState(false);

  useEffect(() => {
    cargarUsuarios();
  }, []);

  async function cargarUsuarios() {
    setCargando(true);
    setError("");
    try {
      const datos = await usuariosApi.listar();
      setUsuarios(datos);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  function abrirCreacion() {
    setUsuarioEditando(null);
    setFormulario(USUARIO_VACIO);
    setError("");
    setErrorReniec("");
    setModalAbierto(true);
  }

  function abrirEdicion(usuario) {
    setUsuarioEditando(usuario);
    setFormulario(usuario);
    setError("");
    setErrorReniec("");
    setModalAbierto(true);
  }

  async function guardar(evento) {
    evento.preventDefault();
    setError("");
    try {
      if (usuarioEditando) {
        await usuariosApi.actualizar(usuarioEditando.id, formulario);
      } else {
        await usuariosApi.crear(formulario);
      }
      setModalAbierto(false);
      cargarUsuarios();
    } catch (err) {
      setError(err.message);
    }
  }

  async function confirmarEliminacion() {
    setError("");
    try {
      await usuariosApi.eliminar(usuarioAEliminar.id);
      setUsuarioAEliminar(null);
      cargarUsuarios();
    } catch (err) {
      setError(err.message);
      setUsuarioAEliminar(null);
    }
  }

  async function buscarPorDni() {
    if (!formulario.dni || formulario.dni.length !== 8) {
      setErrorReniec("Ingresa un DNI válido de 8 dígitos");
      return;
    }
    setErrorReniec("");
    setBuscandoDni(true);
    try {
      const datos = await usuariosApi.buscarPorDni(formulario.dni);
      const apellido = [datos.apellidoPaterno, datos.apellidoMaterno].filter(Boolean).join(" ");
      setFormulario((anterior) => ({ ...anterior, nombre: datos.nombres || "", apellido }));
    } catch (err) {
      setErrorReniec(err.message);
    } finally {
      setBuscandoDni(false);
    }
  }

  async function abrirHistorial(usuario) {
    setUsuarioHistorial(usuario);
    setCargandoHistorial(true);
    try {
      const todos = await prestamosApi.listar();
      setPrestamosUsuario(todos.filter((prestamo) => prestamo.usuario.id === usuario.id));
    } catch (err) {
      setError(err.message);
    } finally {
      setCargandoHistorial(false);
    }
  }

  function actualizarCampo(campo, valor) {
    setFormulario((anterior) => ({ ...anterior, [campo]: valor }));
  }

  const usuariosFiltrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    if (!termino) return usuarios;
    return usuarios.filter(
      (usuario) =>
        usuario.nombre.toLowerCase().includes(termino) ||
        usuario.apellido.toLowerCase().includes(termino) ||
        usuario.dni.includes(termino)
    );
  }, [usuarios, busqueda]);

  return (
    <div>
      <div className="contenido-header">
        <h1>Usuarios</h1>
        <p>Personas registradas en la biblioteca</p>
      </div>

      {error && <div className="mensaje-error">{error}</div>}

      <div className="panel">
        <div className="panel-header">
          <h2>Listado</h2>
          <button className="boton boton-primario" onClick={abrirCreacion}>+ Nuevo usuario</button>
        </div>

        <div className="barra-herramientas">
          <div className="buscador">
            <IconSearch width={16} height={16} />
            <input
              placeholder="Buscar por nombre, apellido o DNI..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
        </div>

        {cargando ? (
          <p className="vacio">Cargando usuarios...</p>
        ) : usuariosFiltrados.length === 0 ? (
          <p className="vacio">
            {usuarios.length === 0 ? "Todavía no hay usuarios registrados" : "Ningún usuario coincide con tu búsqueda"}
          </p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>DNI</th>
                <th>Correo</th>
                <th>Teléfono</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {usuariosFiltrados.map((usuario) => (
                <tr key={usuario.id}>
                  <td>{usuario.nombre} {usuario.apellido}</td>
                  <td>{usuario.dni}</td>
                  <td>{usuario.correo}</td>
                  <td>{usuario.telefono}</td>
                  <td className="acciones">
                    <button className="boton-texto" onClick={() => abrirHistorial(usuario)}>Historial</button>
                    <button className="boton-texto" onClick={() => abrirEdicion(usuario)}>Editar</button>
                    <button className="boton-texto" onClick={() => setUsuarioAEliminar(usuario)}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modalAbierto && (
        <Modal titulo={usuarioEditando ? "Editar usuario" : "Nuevo usuario"} onCerrar={() => setModalAbierto(false)}>
          <form onSubmit={guardar}>
            <div className="campo">
              <label>DNI</label>
              <div style={{ display: "flex", gap: 8 }}>
                <input value={formulario.dni} onChange={(e) => actualizarCampo("dni", e.target.value)} required style={{ flex: 1 }} />
                <button type="button" className="boton boton-secundario" onClick={buscarPorDni} disabled={buscandoDni}>
                  {buscandoDni ? "Buscando..." : "Buscar"}
                </button>
              </div>
            </div>
            {errorReniec && <div className="mensaje-error">{errorReniec}</div>}
            <div className="campo">
              <label>Nombre</label>
              <input value={formulario.nombre} onChange={(e) => actualizarCampo("nombre", e.target.value)} required />
            </div>
            <div className="campo">
              <label>Apellido</label>
              <input value={formulario.apellido} onChange={(e) => actualizarCampo("apellido", e.target.value)} required />
            </div>
            <div className="campo">
              <label>Correo</label>
              <input type="email" value={formulario.correo} onChange={(e) => actualizarCampo("correo", e.target.value)} required />
            </div>
            <div className="campo">
              <label>Teléfono</label>
              <input value={formulario.telefono || ""} onChange={(e) => actualizarCampo("telefono", e.target.value)} />
            </div>
            <div className="modal-acciones">
              <button type="button" className="boton boton-secundario" onClick={() => setModalAbierto(false)}>Cancelar</button>
              <button type="submit" className="boton boton-primario">Guardar</button>
            </div>
          </form>
        </Modal>
      )}

      {usuarioAEliminar && (
        <ConfirmModal
          titulo="Eliminar usuario"
          mensaje={`¿Seguro que quieres eliminar a ${usuarioAEliminar.nombre} ${usuarioAEliminar.apellido}?`}
          onConfirmar={confirmarEliminacion}
          onCancelar={() => setUsuarioAEliminar(null)}
        />
      )}

      {usuarioHistorial && (
        <Modal titulo={`Historial de ${usuarioHistorial.nombre} ${usuarioHistorial.apellido}`} onCerrar={() => setUsuarioHistorial(null)}>
          {cargandoHistorial ? (
            <p className="vacio">Cargando historial...</p>
          ) : prestamosUsuario.length === 0 ? (
            <p className="vacio">Este usuario no tiene préstamos registrados</p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {prestamosUsuario.map((prestamo) => (
                <div key={prestamo.id} style={{ borderBottom: "1px solid var(--linea)", paddingBottom: 10 }}>
                  <strong>{prestamo.libro.titulo}</strong>
                  <div style={{ fontSize: 13, color: "var(--marron-suave)" }}>
                    Prestado: {prestamo.fechaPrestamo} · {prestamo.estado === "ACTIVO" ? "Aún no devuelto" : `Devuelto: ${prestamo.fechaDevolucion}`}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}
