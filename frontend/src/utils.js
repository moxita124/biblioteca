export function fechaHoy() {
  return new Date().toISOString().slice(0, 10);
}

export function estaVencido(prestamo) {
  return prestamo.estado === "ACTIVO" && prestamo.fechaVencimiento && prestamo.fechaVencimiento < fechaHoy();
}
