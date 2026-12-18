import { useRef, useState } from "react";
import Destello from "../components/Destello";
import { SETS_NAVIDAD, fotoSet, srcSetSet } from "../data/setsNavidad";
import { linkWhatsApp } from "../utils/catalogo";
import { evento } from "../utils/analytics";

export default function SetsNavidadPagina() {
  const dialogo = useRef(null);
  const [abierta, setAbierta] = useState(null);

  const abrir = (s) => {
    setAbierta(s);
    dialogo.current.showModal();
    document.documentElement.classList.add("sin-scroll");
  };
  const cerrar = () => dialogo.current.close();
  const alCerrar = () => {
    document.documentElement.classList.remove("sin-scroll");
    setAbierta(null);
  };

  return (
    <section className="catalogo sets" aria-labelledby="t-sets-pagina">
      <h1 id="t-sets-pagina" className="titulo-pagina">
        Sets navideños
        <Destello className="d-titulo" />
      </h1>
      <div className="sets-descripcion">
        <p>Sets armados con amor, listos para regalar.</p>
        <p>
          Porque un regalo es el tiempo invertido en elegir esos lindos detalles que marcan la
          diferencia.
        </p>
        <p>
          Estas son las opciones que combinan accesorios diversos y make up, ideales para un look
          completo.
        </p>
      </div>

      <ul className="sets-grilla">
        {SETS_NAVIDAD.map((s, i) => (
          <li key={s.foto}>
            <button type="button" className="sets-foto" onClick={() => abrir(s)} aria-label={`Ampliar ${s.nombre}`}>
              <img
                src={fotoSet(s.foto, 480)}
                srcSet={srcSetSet(s.foto)}
                sizes="(min-width: 960px) 380px, (min-width: 640px) 46vw, 92vw"
                alt={s.nombre}
                width="1080"
                height="1350"
                loading={i < 2 ? "eager" : "lazy"}
              />
            </button>
          </li>
        ))}
      </ul>

      <p className="sets-consulta">
        <a
          className="boton boton-verde"
          href={linkWhatsApp("¡Hola Eclipssa! Quería consultar por los sets navideños.")}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => evento("whatsapp_sets", { set: "general" })}
        >
          Consultar por WhatsApp
        </a>
      </p>

      <dialog
        ref={dialogo}
        className="sets-ampliada"
        aria-label={abierta?.nombre}
        onClose={alCerrar}
        onClick={(e) => e.target === dialogo.current && cerrar()}
      >
        {abierta && (
          <div className="sets-ampliada-cuerpo">
            <button type="button" className="cerrar" onClick={cerrar} aria-label="Cerrar">×</button>
            <img src={fotoSet(abierta.foto, 1080)} alt={abierta.nombre} width="1080" height="1350" />
            {abierta.consulta && (
              <a
                className="boton boton-verde"
                href={linkWhatsApp(`¡Hola Eclipssa! Me interesa: *${abierta.nombre}* (sets navideños). ¿Está disponible?`)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => evento("whatsapp_sets", { set: abierta.nombre })}
              >
                Consultar por este set
              </a>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
