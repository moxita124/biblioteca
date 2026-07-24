export default function ConfirmModal({ titulo, mensaje, textoConfirmar = "Eliminar", onConfirmar, onCancelar }) {
  return (
    <div className="overlay" onClick={onCancelar}>
      <div className="modal" onClick={(evento) => evento.stopPropagation()}>
        <h2>{titulo}</h2>
        <p style={{ color: "var(--marron-suave)", fontSize: 14 }}>{mensaje}</p>
        <div className="modal-acciones">
          <button className="boton boton-secundario" onClick={onCancelar}>Cancelar</button>
          <button className="boton boton-peligro" onClick={onConfirmar}>{textoConfirmar}</button>
        </div>
      </div>
    </div>
  );
}
