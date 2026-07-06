// components/ResultsPanel.jsx
// Componente de presentación: sólo recibe los resultados ya calculados y los muestra.
// No contiene lógica matemática (esa vive en utils/geometry.js).

function formatoNumero(valor) {
  if (valor === null || valor === undefined || Number.isNaN(valor)) return '—';
  return Number(valor.toFixed(4)).toString();
}

export default function ResultsPanel({ resultados }) {
  const { distancia, puntoMedio, pendiente } = resultados;
  const esVertical = pendiente === null;

  return (
    <section className="results-panel">
      <h2>Resultados</h2>

      <div className="result-card">
        <span className="result-label">Distancia entre A y B</span>
        <span className="result-value">{formatoNumero(distancia)}</span>
      </div>

      <div className="result-card">
        <span className="result-label">Punto medio</span>
        <span className="result-value">
          ({formatoNumero(puntoMedio.x)}, {formatoNumero(puntoMedio.y)})
        </span>
      </div>

      <div className="result-card">
        <span className="result-label">Pendiente (m)</span>
        <span className="result-value">
          {esVertical ? 'Indefinida (recta vertical)' : formatoNumero(pendiente)}
        </span>
      </div>
    </section>
  );
}