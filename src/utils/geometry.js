// utils/geometry.js
// Funciones puras para los cálculos de geometría analítica.
// Se separan de los componentes para mantener la lógica reutilizable y testeable.

export function calcularDistancia(x1, y1, x2, y2) {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}

export function calcularPuntoMedio(x1, y1, x2, y2) {
  return {
    x: (x1 + x2) / 2,
    y: (y1 + y2) / 2,
  };
}

export function calcularPendiente(x1, y1, x2, y2) {
  if (x2 - x1 === 0) return null; // recta vertical: pendiente indefinida
  return (y2 - y1) / (x2 - x1);
}

export function calcularOperaciones({ x1, y1, x2, y2 }) {
  return {
    distancia: calcularDistancia(x1, y1, x2, y2),
    puntoMedio: calcularPuntoMedio(x1, y1, x2, y2),
    pendiente: calcularPendiente(x1, y1, x2, y2),
  };
}