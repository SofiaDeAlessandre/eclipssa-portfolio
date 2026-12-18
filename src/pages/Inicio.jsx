import Hero from "../components/Hero";
import BannerSets from "../components/BannerSets";
import Destacados from "../components/Destacados";
import Colecciones from "../components/Colecciones";
import Contacto from "../components/Contacto";

export default function Inicio({ onAbrir }) {
  return (
    <>
      <Hero onAbrir={onAbrir} />
      <BannerSets />
      <Destacados onAbrir={onAbrir} />
      <Colecciones />
      <Contacto />
    </>
  );
}
