// App.jsx
// Componente principal: mantiene el estado de los dos puntos,
// dispara el cálculo (utils/geometry.js) y compone los componentes hijos.

import { useState } from 'react';
import PointForm from './components/PointForm';
import ResultsPanel from './components/ResultsPanel';
import { calcularOperaciones } from './utils/geometry';
import './App.css';

function App() {
  const [puntoA, setPuntoA] = useState({ x: 0, y: 0 });
  const [puntoB, setPuntoB] = useState({ x: 4, y: 6 });

  const handleChangeA = (campo, valor) => {
    setPuntoA((prev) => ({ ...prev, [campo]: valor === '' ? '' : Number(valor) }));
  };

  const handleChangeB = (campo, valor) => {
    setPuntoB((prev) => ({ ...prev, [campo]: valor === '' ? '' : Number(valor) }));
  };

  const datosValidos =
    puntoA.x !== '' && puntoA.y !== '' && puntoB.x !== '' && puntoB.y !== '';

  const resultados = datosValidos
    ? calcularOperaciones({ x1: puntoA.x, y1: puntoA.y, x2: puntoB.x, y2: puntoB.y })
    : null;

  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="eyebrow">Geometría analítica</span>
        <h1>Operaciones entre dos puntos del plano</h1>
        <p className="subtitle">
          Ingresa las coordenadas de los puntos A y B para calcular la distancia,
          el punto medio y la pendiente de la recta que los une.
        </p>
      </header>

      <main className="app-main">
        <div className="forms-grid">
          <PointForm label="Punto A" x={puntoA.x} y={puntoA.y} onChange={handleChangeA} />
          <PointForm label="Punto B" x={puntoB.x} y={puntoB.y} onChange={handleChangeB} />
        </div>

        {datosValidos ? (
          <ResultsPanel resultados={resultados} />
        ) : (
          <p className="warning">Completa las cuatro coordenadas para ver los resultados.</p>
        )}
      </main>

      <footer className="app-footer">
        <p>React + Vite · Proyecto académico</p>
      </footer>
    </div>
  );
}

export default App;