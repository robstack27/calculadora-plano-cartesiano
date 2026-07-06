// components/PointForm.jsx
// Componente reutilizable: recibe un punto (label, x, y) y una función onChange.
// Se usa dos veces en App.jsx, una para el Punto A y otra para el Punto B.

export default function PointForm({ label, x, y, onChange }) {
  return (
    <fieldset className="point-form">
      <legend>{label}</legend>

      <div className="field-row">
        <label htmlFor={`${label}-x`}>x</label>
        <input
          id={`${label}-x`}
          type="number"
          value={x}
          onChange={(e) => onChange('x', e.target.value)}
        />
      </div>

      <div className="field-row">
        <label htmlFor={`${label}-y`}>y</label>
        <input
          id={`${label}-y`}
          type="number"
          value={y}
          onChange={(e) => onChange('y', e.target.value)}
        />
      </div>
    </fieldset>
  );
}