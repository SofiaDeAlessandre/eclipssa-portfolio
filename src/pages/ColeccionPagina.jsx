import { useEffect } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import Destello from "../components/Destello";
import { Tarjeta } from "../components/Catalogo";
import { PRODUCTOS, COLECCIONES, COLECCIONES_BANNER } from "../data/productos";

export default function ColeccionPagina({ onAbrir }) {
  const { coleccion } = useParams();
  const actual = COLECCIONES_BANNER.find((c) => c.slug === coleccion);

  useEffect(() => {
    if (actual) document.title = `${COLECCIONES[actual.id]} | Eclipssa`;
  }, [actual]);

  if (!actual) return <Navigate to="/" replace />;
  const items = PRODUCTOS.filter((p) => p.coleccion === actual.id);
  const otra = COLECCIONES_BANNER.find((c) => c.id !== actual.id);

  return (
    <section className="catalogo" aria-labelledby="t-coleccion">
      <h1 id="t-coleccion" className="titulo-pagina">
        {COLECCIONES[actual.id]}
        <Destello className="d-titulo" />
      </h1>
      <p className="coleccion-pagina-frase">{actual.texto}</p>
      <ul className="grilla">
        {items.map((p) => <Tarjeta key={p.id} p={p} onAbrir={onAbrir} />)}
      </ul>
      {otra && (
        <p className="coleccion-pagina-otra">
          <Link className="boton boton-borde" to={`/coleccion/${otra.slug}`}>
            Ver {COLECCIONES[otra.id]}
          </Link>
        </p>
      )}
    </section>
  );
}
