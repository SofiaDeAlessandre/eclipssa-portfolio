import { Link } from "react-router-dom";
import { SETS_NAVIDAD, fotoSet, srcSetSet } from "../data/setsNavidad";

// Banner del inicio (debajo del primer carrusel): foto de portada + botón a la página de sets
export default function BannerSets() {
  const portada = SETS_NAVIDAD[0].foto;
  return (
    <section className="sets-banner" aria-label="Sets navideños">
      <Link to="/sets-navidenos" className="sets-tarjeta" tabIndex={-1} aria-hidden="true">
        <img
          src={fotoSet(portada, 480)}
          srcSet={srcSetSet(portada)}
          sizes="(min-width: 640px) 420px, 92vw"
          alt=""
          width="1080"
          height="1350"
          loading="lazy"
        />
      </Link>
      <Link to="/sets-navidenos" className="boton sets-boton">Ver los sets navideños</Link>
    </section>
  );
}
