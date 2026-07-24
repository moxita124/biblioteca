export default function BarChart({ datos }) {
  if (datos.length === 0) {
    return <p className="vacio">Todavía no hay suficientes préstamos para mostrar estadísticas</p>;
  }

  const maximo = Math.max(...datos.map((item) => item.valor), 1);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {datos.map((item) => (
        <div key={item.etiqueta}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}>
            <span style={{ color: "var(--texto)", fontWeight: 600 }}>{item.etiqueta}</span>
            <span style={{ color: "var(--marron-suave)", fontWeight: 700 }}>{item.valor}</span>
          </div>
          <div style={{ background: "var(--crema-suave)", borderRadius: 6, height: 10, overflow: "hidden" }}>
            <div
              style={{
                width: `${(item.valor / maximo) * 100}%`,
                background: "var(--acento)",
                height: "100%",
                borderRadius: 6
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
