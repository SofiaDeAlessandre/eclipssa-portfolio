// Banner fino que corre de derecha a izquierda arriba del header
const FRASES = [
  "Brillá en estas fiestas con nuestros accesorios",
  "El mejor cierre de año se acompaña con un buen detalle: en estas fiestas regalá Eclipssa",
  "Descuentos con transferencia",
];

function Tira({ oculta }) {
  return (
    <span className="banner-tira" aria-hidden={oculta || undefined}>
      {FRASES.map((f) => (
        <span key={f} className="banner-frase">{f}<span className="banner-sep" aria-hidden="true">✦</span></span>
      ))}
    </span>
  );
}

export default function BannerFiestas() {
  return (
    <div className="banner-fiestas" role="note" aria-label="Novedades">
      <div className="banner-pista">
        <Tira />
        <Tira oculta />
      </div>
    </div>
  );
}
