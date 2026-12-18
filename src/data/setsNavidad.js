// Sets navideños: fotos en public/img/set-navidad-XX-480.webp y -1080.webp
// "consulta: true" muestra el botón de WhatsApp al abrir la foto.
export const SETS_NAVIDAD = [
  { foto: "set-navidad-01", nombre: "Sets navideños" },
  { foto: "set-navidad-02", nombre: "Set Armonía Blanco", consulta: true },
  { foto: "set-navidad-03", nombre: "Set Abundancia", consulta: true },
  { foto: "set-navidad-04", nombre: "Set Fantasy Silver", consulta: true },
  { foto: "set-navidad-05", nombre: "Set Fantasy Gold", consulta: true },
  { foto: "set-navidad-06", nombre: "Set Silver Luxury Blanco", consulta: true },
  { foto: "set-navidad-07", nombre: "Set Serenidad", consulta: true },
  { foto: "set-navidad-08", nombre: "Set Sol & Luna", consulta: true },
  { foto: "set-navidad-09", nombre: "Set Essential Blanco", consulta: true },
  { foto: "set-navidad-10", nombre: "Set Velvet Glam", consulta: true },
  { foto: "set-navidad-11", nombre: "Set Ámbar", consulta: true },
  { foto: "set-navidad-12", nombre: "Set Sueño Rose Gold", consulta: true },
  { foto: "set-navidad-13", nombre: "Complementos: estuche y alhajero", consulta: true },
  { foto: "set-navidad-14", nombre: "¿Cómo funcionan los sets?" },
];

export const fotoSet = (nombre, ancho = 480) => `/img/${nombre}-${ancho}.webp`;
export const srcSetSet = (nombre) =>
  `${fotoSet(nombre, 480)} 480w, ${fotoSet(nombre, 1080)} 1080w`;
