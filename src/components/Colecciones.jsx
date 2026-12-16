import { Link } from "react-router-dom";
import Destello from "./Destello";
import { COLECCIONES, COLECCIONES_BANNER } from "../data/productos";
import { foto, srcSet } from "../utils/catalogo";

// Banner del inicio: "Conocé nuestras colecciones"
export default function Colecciones() {
  return (
    <section className="colecciones" aria-labelledby="t-colecciones">
      <h2 id="t-colecciones">
        Conocé nuestras colecciones
        <Destello className="d-titulo" />
      </h2>
      <p className="colecciones-bajada">Celestial y Romántica</p>
      <div className="colecciones-grilla">
        {COLECCIONES_BANNER.map((c) => (
          <Link key={c.id} to={`/coleccion/${c.slug}`} className="coleccion-tarjeta">
            <img
              src={foto(c.foto, 960)}
              srcSet={srcSet(c.foto)}
              sizes="(min-width: 760px) 45vw, 92vw"
              alt=""
              loading="lazy"
            />
            <span className="coleccion-texto">
              <span className="coleccion-nombre">{COLECCIONES[c.id]}</span>
              <span className="coleccion-frase">{c.texto}</span>
              <span className="coleccion-ver">Ver colección</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
