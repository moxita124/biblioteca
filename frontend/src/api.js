const BASE_URL = "http://localhost:8081";

async function manejarRespuesta(respuesta) {
  if (respuesta.status === 204) {
    return null;
  }
  const texto = await respuesta.text();
  let datos = null;
  if (texto) {
    try {
      datos = JSON.parse(texto);
    } catch {
      datos = texto;
    }
  }
  if (!respuesta.ok) {
    const mensaje = typeof datos === "string" ? datos : datos?.message || datos?.error || "Ocurrió un error";
    throw new Error(mensaje);
  }
  return datos;
}

async function solicitar(ruta, opciones = {}) {
  const respuesta = await fetch(`${BASE_URL}${ruta}`, {
    headers: { "Content-Type": "application/json" },
    ...opciones
  });
  return manejarRespuesta(respuesta);
}

export const librosApi = {
  listar: () => solicitar("/libros"),
  crear: (libro) => solicitar("/libros", { method: "POST", body: JSON.stringify(libro) }),
  actualizar: (id, libro) => solicitar(`/libros/${id}`, { method: "PUT", body: JSON.stringify(libro) }),
  eliminar: (id) => solicitar(`/libros/${id}`, { method: "DELETE" }),
  listarCategorias: () => solicitar("/libros/categorias")
};

export const usuariosApi = {
  listar: () => solicitar("/usuarios"),
  crear: (usuario) => solicitar("/usuarios", { method: "POST", body: JSON.stringify(usuario) }),
  actualizar: (id, usuario) => solicitar(`/usuarios/${id}`, { method: "PUT", body: JSON.stringify(usuario) }),
  eliminar: (id) => solicitar(`/usuarios/${id}`, { method: "DELETE" }),
  buscarPorDni: (dni) => solicitar(`/usuarios/dni/${dni}`)
};

export const prestamosApi = {
  listar: () => solicitar("/prestamos"),
  crear: (libroId, usuarioId) => solicitar("/prestamos", { method: "POST", body: JSON.stringify({ libroId, usuarioId }) }),
  devolver: (id) => solicitar(`/prestamos/${id}/devolucion`, { method: "PUT" }),
  renovar: (id) => solicitar(`/prestamos/${id}/renovar`, { method: "PUT" }),
  eliminar: (id) => solicitar(`/prestamos/${id}`, { method: "DELETE" })
};

export const infoApi = {
  obtener: () => solicitar("/info")
};
