import { useEffect, useState } from "react";
import { infoApi } from "../api.js";

export default function Acerca() {
  const [info, setInfo] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    infoApi
      .obtener()
      .then(setInfo)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div>
      <div className="contenido-header">
        <h1>Acerca de la biblioteca</h1>
        <p>Horarios, reglas de préstamo y contacto</p>
      </div>

      {error && <div className="mensaje-error">{error}</div>}

      <div className="panel" style={{ marginBottom: 24 }}>
        <div className="panel-header">
          <h2>Horario de atención</h2>
        </div>
        <p style={{ fontSize: 14, lineHeight: 1.7 }}>
          Lunes a viernes: 8:00 a.m. – 6:00 p.m.
          <br />
          Sábados: 9:00 a.m. – 1:00 p.m.
          <br />
          Domingos y feriados: cerrado
        </p>
      </div>

      <div className="panel" style={{ marginBottom: 24 }}>
        <div className="panel-header">
          <h2>Reglas de préstamo</h2>
        </div>
        {info ? (
          <ul style={{ paddingLeft: 20, fontSize: 14, lineHeight: 1.9, color: "var(--texto)" }}>
            <li>Cada usuario puede tener hasta <strong>{info.limitePrestamos}</strong> préstamos activos a la vez.</li>
            <li>El plazo de devolución es de <strong>{info.diasPrestamo}</strong> días desde la fecha del préstamo.</li>
            <li>Un préstamo se puede renovar una sola vez, por <strong>{info.diasRenovacion}</strong> días adicionales, siempre que no esté vencido.</li>
            <li>Los préstamos devueltos con atraso generan una multa de <strong>S/ {info.multaPorDia.toFixed(2)}</strong> por día de retraso.</li>
          </ul>
        ) : (
          <p className="vacio">Cargando reglas...</p>
        )}
      </div>

      <div className="panel">
        <div className="panel-header">
          <h2>Contacto</h2>
        </div>
        <p style={{ fontSize: 14, lineHeight: 1.7 }}>
          ¿Tienes dudas o problemas con un préstamo? Escríbenos a{" "}
          <strong>biblioteca@tudominio.com</strong>.
        </p>
      </div>
    </div>
  );
}
