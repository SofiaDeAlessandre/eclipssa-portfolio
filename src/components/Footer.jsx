import { Link } from "react-router-dom";
import Logo from "./Logo";
import { INSTAGRAM } from "../data/productos";
import { linkWhatsApp, MENSAJE_GENERAL } from "../utils/catalogo";

export default function Footer() {
  const subir = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="footer">
      <button type="button" className="subir" onClick={subir} aria-label="Volver arriba">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <Link to="/" aria-label="Eclipssa, ir al inicio" className="footer-logo">
        <Logo className="logo-pie" />
      </Link>
      <p className="pie-lema">Accesorios para enamorarte</p>
      <div className="footer-links">
        <a href={linkWhatsApp(MENSAJE_GENERAL)} target="_blank" rel="noopener">WhatsApp</a>
        <a href={INSTAGRAM} target="_blank" rel="noopener">Instagram</a>
      </div>
    </footer>
  );
}
