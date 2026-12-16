import { precioTexto } from "../utils/catalogo";

// Precio con el anterior tachado arriba (si lo tiene)
export default function Precio({ p, className = "" }) {
  return (
    <span className={`precio ${className}`}>
      {p.precioAnterior && (
        <s className="precio-anterior" aria-label={`Antes ${precioTexto(p.precioAnterior)}`}>
          {precioTexto(p.precioAnterior)}
        </s>
      )}
      <span className="precio-actual">{precioTexto(p.precio)}</span>
      {p.lanzamiento && <span className="precio-aviso">Precio de lanzamiento</span>}
    </span>
  );
}
