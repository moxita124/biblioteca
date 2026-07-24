export default function Modal({ titulo, children, onCerrar }) {
  return (
    <div className="overlay" onClick={onCerrar}>
      <div className="modal" onClick={(evento) => evento.stopPropagation()}>
        <h2>{titulo}</h2>
        {children}
      </div>
    </div>
  );
}
