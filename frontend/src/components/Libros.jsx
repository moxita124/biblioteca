import { useEffect, useMemo, useState } from "react";
import { librosApi } from "../api.js";
import Modal from "./Modal.jsx";
import ConfirmModal from "./ConfirmModal.jsx";
import { IconSearch } from "./Icons.jsx";

const LIBRO_VACIO = { titulo: "", autor: "", isbn: "", categoria: "", stock: 0, estado: "DISPONIBLE" };

export default function Libros() {
  const [libros, setLibros] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState("TODAS");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [libroEditando, setLibroEditando] = useState(null);
  const [formulario, setFormulario] = useState(LIBRO_VACIO);
  const [libroAEliminar, setLibroAEliminar] = useState(null);

  useEffect(() => {
    cargarLibros();
    cargarCategorias();
  }, []);

  async function cargarLibros() {
    setCargando(true);
    setError("");
    try {
      const datos = await librosApi.listar();
      setLibros(datos);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  async function cargarCategorias() {
    try {
      const datos = await librosApi.listarCategorias();
      setCategorias(datos);
    } catch {
      setCategorias([]);
    }
  }

  function abrirCreacion() {
    setLibroEditando(null);
    setFormulario({ ...LIBRO_VACIO, categoria: categorias[0] || "" });
    setError("");
    setModalAbierto(true);
  }

  function abrirEdicion(libro) {
    setLibroEditando(libro);
    setFormulario(libro);
    setError("");
    setModalAbierto(true);
  }

  async function guardar(evento) {
    evento.preventDefault();
    setError("");
    try {
      const datos = { ...formulario, stock: Number(formulario.stock) };
      if (libroEditando) {
        await librosApi.actualizar(libroEditando.id, datos);
      } else {
        await librosApi.crear(datos);
      }
      setModalAbierto(false);
      cargarLibros();
    } catch (err) {
      setError(err.message);
    }
  }

  async function confirmarEliminacion() {
    setError("");
    try {
      await librosApi.eliminar(libroAEliminar.id);
      setLibroAEliminar(null);
      cargarLibros();
    } catch (err) {
      setError(err.message);
      setLibroAEliminar(null);
    }
  }

  function actualizarCampo(campo, valor) {
    setFormulario((anterior) => ({ ...anterior, [campo]: valor }));
  }

  const librosFiltrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    return libros.filter((libro) => {
      const coincideTermino =
        !termino ||
        libro.titulo.toLowerCase().includes(termino) ||
        libro.autor.toLowerCase().includes(termino) ||
        (libro.categoria || "").toLowerCase().includes(termino);
      const coincideCategoria = filtroCategoria === "TODAS" || libro.categoria === filtroCategoria;
      return coincideTermino && coincideCategoria;
    });
  }, [libros, busqueda, filtroCategoria]);

  return (
    <div>
      <div className="contenido-header">
        <h1>Libros</h1>
        <p>Catálogo de tu biblioteca</p>
      </div>

      {error && <div className="mensaje-error">{error}</div>}

      <div className="panel">
        <div className="panel-header">
          <h2>Catálogo</h2>
          <button className="boton boton-primario" onClick={abrirCreacion}>+ Nuevo libro</button>
        </div>

        <div className="barra-herramientas">
          <div className="buscador">
            <IconSearch width={16} height={16} />
            <input
              placeholder="Buscar por título, autor o categoría..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
          <select className="select-filtro" value={filtroCategoria} onChange={(e) => setFiltroCategoria(e.target.value)}>
            <option value="TODAS">Todas las categorías</option>
            {categorias.map((categoria) => (
              <option key={categoria} value={categoria}>{categoria}</option>
            ))}
          </select>
        </div>

        {cargando ? (
          <p className="vacio">Cargando libros...</p>
        ) : librosFiltrados.length === 0 ? (
          <p className="vacio">
            {libros.length === 0 ? "Todavía no hay libros registrados" : "Ningún libro coincide con tu búsqueda"}
          </p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Título</th>
                <th>Autor</th>
                <th>ISBN</th>
                <th>Categoría</th>
                <th>Stock</th>
                <th>Estado</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {librosFiltrados.map((libro) => (
                <tr key={libro.id}>
                  <td>{libro.titulo}</td>
                  <td>{libro.autor}</td>
                  <td>{libro.isbn}</td>
                  <td>{libro.categoria}</td>
                  <td>{libro.stock}</td>
                  <td>
                    <span className={`badge ${libro.estado === "DISPONIBLE" ? "badge-disponible" : "badge-agotado"}`}>
                      {libro.estado}
                    </span>
                  </td>
                  <td className="acciones">
                    <button className="boton-texto" onClick={() => abrirEdicion(libro)}>Editar</button>
                    <button className="boton-texto" onClick={() => setLibroAEliminar(libro)}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modalAbierto && (
        <Modal titulo={libroEditando ? "Editar libro" : "Nuevo libro"} onCerrar={() => setModalAbierto(false)}>
          <form onSubmit={guardar}>
            <div className="campo">
              <label>Título</label>
              <input value={formulario.titulo} onChange={(e) => actualizarCampo("titulo", e.target.value)} required />
            </div>
            <div className="campo">
              <label>Autor</label>
              <input value={formulario.autor} onChange={(e) => actualizarCampo("autor", e.target.value)} required />
            </div>
            <div className="campo">
              <label>ISBN</label>
              <input value={formulario.isbn} onChange={(e) => actualizarCampo("isbn", e.target.value)} required />
            </div>
            <div className="campo">
              <label>Categoría</label>
              <select value={formulario.categoria || ""} onChange={(e) => actualizarCampo("categoria", e.target.value)}>
                {categorias.map((categoria) => (
                  <option key={categoria} value={categoria}>{categoria}</option>
                ))}
              </select>
            </div>
            <div className="campo">
              <label>Stock</label>
              <input type="number" min="0" value={formulario.stock} onChange={(e) => actualizarCampo("stock", e.target.value)} required />
            </div>
            <div className="campo">
              <label>Estado</label>
              <select value={formulario.estado} onChange={(e) => actualizarCampo("estado", e.target.value)}>
                <option value="DISPONIBLE">DISPONIBLE</option>
                <option value="AGOTADO">AGOTADO</option>
              </select>
            </div>
            <div className="modal-acciones">
              <button type="button" className="boton boton-secundario" onClick={() => setModalAbierto(false)}>Cancelar</button>
              <button type="submit" className="boton boton-primario">Guardar</button>
            </div>
          </form>
        </Modal>
      )}

      {libroAEliminar && (
        <ConfirmModal
          titulo="Eliminar libro"
          mensaje={`¿Seguro que quieres eliminar "${libroAEliminar.titulo}"? Esta acción no se puede deshacer.`}
          onConfirmar={confirmarEliminacion}
          onCancelar={() => setLibroAEliminar(null)}
        />
      )}
    </div>
  );
}
