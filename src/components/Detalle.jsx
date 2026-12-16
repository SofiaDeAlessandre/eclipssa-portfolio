import { useEffect, useRef, useState } from "react";
import { COLECCIONES } from "../data/productos";
import { foto, srcSet, linkWhatsApp, mensajeProducto } from "../utils/catalogo";
import Precio from "./Precio";
import { evento } from "../utils/analytics";

export default function Detalle({ producto: p, onCerrar }) {
  const dialogo = useRef(null);
  const [variante, setVariante] = useState(null);
  const [fotoActual, setFotoActual] = useState(0);

  useEffect(() => {
    const d = dialogo.current;
    if (p && !d.open) {
      setVariante(p.variantes?.find((v) => !p.agotadas?.includes(v)) ?? null);
      setFotoActual(0);
      d.showModal();
      d.querySelector(".galeria")?.scrollTo({ left: 0 });
      document.documentElement.classList.add("sin-scroll");
    }
  }, [p]);

  const cerrar = () => {
    dialogo.current.close();
  };

  const alCerrar = () => {
    document.documentElement.classList.remove("sin-scroll");
    onCerrar();
  };

  const irAFoto = (i) => {
    const g = dialogo.current.querySelector(".galeria");
    const total = p.fotos.length;
    const destino = (i + total) % total;
    g.scrollTo({ left: g.clientWidth * destino, behavior: "smooth" });
    setFotoActual(destino);
  };

  const alDeslizar = (e) => {
    const el = e.currentTarget;
    setFotoActual(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <dialog
      ref={dialogo}
      className="detalle"
      aria-labelledby="detalle-nombre"
      onClose={alCerrar}
      onClick={(e) => e.target === dialogo.current && cerrar()}
    >
      {p && (
        <div className="detalle-cuerpo">
          <button type="button" className="cerrar" onClick={cerrar} aria-label="Cerrar">×</button>

          <div className="detalle-fotos">
            <div className="galeria" onScroll={alDeslizar}>
              {p.fotos.map((f, i) => (
                <img
                  key={f}
                  src={foto(f, 960)}
                  srcSet={srcSet(f)}
                  sizes="(min-width: 900px) 440px, 100vw"
                  alt={`${p.nombre}, foto ${i + 1} de ${p.fotos.length}`}
                />
              ))}
            </div>
            {p.fotos.length > 1 && (
              <>
                <button type="button" className="galeria-flecha anterior" onClick={() => irAFoto(fotoActual - 1)} aria-label="Foto anterior">‹</button>
                <button type="button" className="galeria-flecha siguiente" onClick={() => irAFoto(fotoActual + 1)} aria-label="Foto siguiente">›</button>
                <div className="puntos">
                  {p.fotos.map((f, i) => (
                    <button
                      key={f}
                      type="button"
                      className={i === fotoActual ? "activo" : ""}
                      aria-label={`Ver foto ${i + 1}`}
                      aria-current={i === fotoActual}
                      onClick={() => irAFoto(i)}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="detalle-info">
            {p.coleccion && <p className="detalle-coleccion">{COLECCIONES[p.coleccion]}</p>}
            <h3 id="detalle-nombre">{p.nombre}</h3>
            {p.detalle && <p className="detalle-texto">{p.detalle}</p>}
            {p.material && (
              <p className="detalle-material">
                {p.material}
                {p.bijou && p.material !== "Bijou" && " (bijou)"}
              </p>
            )}
            <p className="detalle-precio"><Precio p={p} /></p>

            {p.variantes && (
              <fieldset className="variantes">
                <legend>Elegí la opción</legend>
                {p.variantes.map((v) => {
                  const agotada = p.agotadas?.includes(v);
                  return (
                    <label key={v} className={`variante ${agotada ? "agotada" : ""}`}>
                      <input
                        type="radio"
                        name="variante"
                        value={v}
                        checked={variante === v}
                        disabled={agotada}
                        onChange={() => setVariante(v)}
                      />
                      <span>{v}{agotada && <small> · Sin stock</small>}</span>
                    </label>
                  );
                })}
              </fieldset>
            )}

            <a
              className="boton boton-wa"
              href={linkWhatsApp(mensajeProducto(p, variante))}
              onClick={() => evento("consulta_whatsapp", { producto: p.nombre, opcion: variante ?? "" })}
              target="_blank"
              rel="noopener"
            >
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}
