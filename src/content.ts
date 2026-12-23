// ─────────────────────────────────────────────────────────────
// Todo el contenido editable de la landing vive en este archivo.
// Los datos marcados con "TODO: dato del cliente" están vacíos a
// propósito: mientras queden vacíos, ese elemento NO se muestra.
// ─────────────────────────────────────────────────────────────

/** Contacto. El número se usa para WhatsApp Y para llamadas.
 *  Nunca se muestra como texto en la página: solo vive en los links
 *  (wa.me / tel:) y en los datos estructurados para Google. */
export const contacto = {
  numero: "5491176278759", // formato internacional sin "+": 54 9 11 7627-8759
  instagram: "jackblackfumigaciones247", // usuario sin @. Vacío = no se muestra el botón.
  tiktok: "jackblackfumigaciones247", // usuario sin @. Vacío = no se muestra el botón.
  habilitacion: "", // TODO: dato del cliente — ej: "Habilitación N° 1234". Vacío = no se muestra.
  zona: "CABA y alrededores",
  direccion: { calle: "Larrea 786", barrio: "Balvanera", ciudad: "CABA" },
};

/** URL pública del sitio (para Open Graph y JSON-LD). Definila en Vercel con NEXT_PUBLIC_SITE_URL. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/** Marca: el nombre va en hueso y el eslogan, en rojo. */
export const marca = {
  nombre: "Jack Black",
  eslogan: "Fumigaciones 24/7",
};

export const seo = {
  title: `${marca.nombre} · ${marca.eslogan} en CABA y alrededores`,
  description: `${marca.nombre}: fumigaciones, desinsectaciones, desratizaciones y limpieza de tanques en CABA y alrededores. Guardia las 24 horas, los 7 días. Escribinos por WhatsApp o llamanos.`,
};

/** Mensajes prearmados de WhatsApp. Cada uno termina con un emoji referido a la consulta;
 *  los emojis de servicios, plagas y presupuestos están en el campo `emoji` de cada ítem. */
export const mensajes = {
  general: "Hola, tengo una plaga y quiero consultar 🐛",
  otraPlaga: "Hola, tengo otra plaga y te mando una foto 📸",
  servicio: (servicio: string, emoji: string) => `Hola, quiero consultar por ${servicio.toLowerCase()} ${emoji}`,
  plaga: (plaga: string, emoji: string) => `Hola, tengo un problema de ${plaga.toLowerCase()} ${emoji}`,
  presupuesto: (para: string, emoji: string) => `Hola, quiero pedir un presupuesto para ${para} ${emoji}`,
};

export const nav = [
  { label: "Servicios", href: "#servicios" },
  { label: "Plagas", href: "#plagas" },
  { label: "Quiénes somos", href: "#nosotros" },
];

export const hero = {
  etiqueta: " Control de plagas · CABA y alrededores",
  titulo: [marca.nombre.toUpperCase(), marca.eslogan.toUpperCase()], // [marca en hueso, eslogan en rojo]
  bajada:
    "Las plagas aparecen a cualquier hora. Nosotros también.",
  ctaWhatsapp: "Escribinos por WhatsApp",
  ctaLlamar: "Llamar ahora",
  guardia: "Guardia activa · Día y noche",
};

export type PlagaId = "cucaracha" | "rata" | "chinche" | "pulga" | "avispa" | "abeja" | "murcielago";
export const tramaPlaga = (id: PlagaId) => `/trama/plagas/trama-${id}.webp`;

/** Animación del hero: las plagas van de a una hacia "JACK BLACK", huelen, la onda roja
 *  las espanta y huyen. Cada plaga tiene un turno de `heroTurnoSegundos`; el ciclo completo
 *  dura turnos × cantidad de plagas y se repite. Podés reordenar, sacar o sumar plagas.
 *  - `modo`: "camina" (vista de arriba, mira al título y gira al huir), "rata" (de perfil,
 *    entra por la derecha) o "vuelo" (murciélago: entra en diagonal desde arriba a la izquierda).
 *  - `a`: ángulo de llegada para "camina" (90 = izquierda, 180 = arriba, 270 = derecha,
 *    135 = arriba-izquierda, 225 = arriba-derecha).
 *  - `borde`: distancia desde el centro del título hasta donde frena (sin contar su tamaño). */
export const heroTurnoSegundos = 5;

const bordeLateral = "min(40vw, 30.5rem)"; // mitad del ancho de "JACK BLACK"
const bordeArriba = "min(14vw, 10.5rem)"; // mitad del alto del título
const bordeDiagonal = "min(20vw, 15rem)";

export const heroPlagas: {
  plaga: PlagaId;
  modo: "camina" | "rata" | "vuelo";
  a?: number;
  borde: string;
  size: number;
}[] = [
  { plaga: "rata", modo: "rata", borde: bordeLateral, size: 130 },
  { plaga: "murcielago", modo: "vuelo", borde: bordeDiagonal, size: 150 },
  { plaga: "cucaracha", modo: "camina", a: 90, borde: bordeLateral, size: 110 },
  { plaga: "avispa", modo: "camina", a: 225, borde: bordeDiagonal, size: 112 },
  { plaga: "chinche", modo: "camina", a: 180, borde: bordeArriba, size: 96 },
  { plaga: "abeja", modo: "camina", a: 135, borde: bordeDiagonal, size: 104 },
  { plaga: "pulga", modo: "camina", a: 270, borde: bordeLateral, size: 96 },
];

/** Color del título del servicio al pasar el puntero. Por defecto, rojo. */
export type AcentoServicio = "rojo" | "verde" | "celeste";

export const servicios = {
  etiqueta: "Servicios",
  publico: "Para hogares, empresas y consorcios",
  cta: "Consultar",
  items: [
    { nombre: "Fumigaciones", emoji: "💨", descripcion: "Tratamiento integral para casas, comercios y edificios." },
    {
      nombre: "Fumigaciones ecológicas",
      emoji: "♻️",
      descripcion: "Productos de bajo impacto para ambientes con chicos, mascotas o alimentos.",
      acento: "verde",
    },
    { nombre: "Desinsectaciones", emoji: "🐜", descripcion: "Cucarachas, hormigas, pulgas, chinches y otros insectos." },
    { nombre: "Desratizaciones", emoji: "🐀", descripcion: "Ratas y ratones: cebos, tramperas y cierre de accesos." },
    { nombre: "Control de plagas", emoji: "🛡️", descripcion: "Planes preventivos con visitas periódicas y certificado." },
    {
      nombre: "Limpieza de tanques de agua",
      emoji: "💧",
      descripcion: "Limpieza y desinfección para casas, comercios y consorcios.",
      acento: "celeste",
    },
  ] as { nombre: string; emoji: string; descripcion: string; acento?: AcentoServicio }[],
};

export const fraseMarca = {
  lineas: ["LA PLAGA", "NO ESPERA.", "NOSOTROS", "TAMPOCO."],
  rojasDesde: 2, // índice desde el que las líneas van en rojo
};

export const plagas = {
  etiqueta: "Plagas que controlamos",
  titulo: ["UNA PLAGA,", "UN ESPECIALISTA."],
  texto: "Cada plaga tiene su método. Elegí la tuya y escribinos: te respondemos a cualquier hora.",
  cta: "Consultar",
  items: [
    // Chinches, pulgas y avispas no tienen emoji propio: se usa el más cercano.
    { id: "cucaracha", nombre: "Cucarachas", emoji: "🪳", escala: 0.7, linea: "Gel y cebos en grietas, cocina y baños." },
    { id: "rata", nombre: "Ratas", emoji: "🐀", escala: 0.76, linea: "Cebos, tramperas y cierre de accesos." },
    { id: "chinche", nombre: "Chinches", emoji: "🛏️", escala: 0.7, linea: "Colchones, camas, muebles y ambientes." },
    { id: "pulga", nombre: "Pulgas", emoji: "🐾", escala: 0.74, linea: "Pisos, alfombras y zonas de mascotas." },
    { id: "avispa", nombre: "Avispas", emoji: "🐝", escala: 0.74, linea: "Retiro del avispero sin que te expongas." },
    { id: "abeja", nombre: "Abejas", emoji: "🍯", escala: 0.74, linea: "Manejo seguro del enjambre." },
    { id: "murcielago", nombre: "Murciélagos", emoji: "🦇", escala: 0.82, linea: "Retiro de la colonia y cierre de accesos." },
  ] satisfies { id: PlagaId; nombre: string; emoji: string; escala: number; linea: string }[],
  otra: {
    titulo: "¿OTRA PLAGA?",
    texto: "Contanos qué ves y mandanos una foto. Te decimos qué hacer.",
    cta: "Escribinos",
  },
};

export const paraQuien = {
  etiqueta: "Para quién trabajamos",
  titulo: ["CASAS, EMPRESAS", "Y CONSORCIOS."],
  cta: "Pedir presupuesto",
  items: [
    {
      icono: "casa",
      titulo: "Particulares",
      subtitulo: "Hogares",
      texto: "Casas y departamentos. Vamos cuando lo necesitás, también de noche y los fines de semana.",
      presupuestoPara: "mi casa",
      emoji: "🏠",
    },
    {
      icono: "local",
      titulo: "Empresas",
      subtitulo: "Comercios y oficinas",
      texto:
        "Gastronomía, locales, oficinas y depósitos. Trabajamos sin frenar tu negocio y te dejamos el certificado.",
      presupuestoPara: "mi empresa",
      emoji: "🏪",
    },
    {
      icono: "edificio",
      titulo: "Consorcios",
      subtitulo: "Edificios y administraciones",
      texto: "Planes periódicos para espacios comunes y limpieza de tanques de agua.",
      presupuestoPara: "un consorcio",
      emoji: "🏢",
    },
  ] as const,
};

export const nosotros = {
  etiqueta: "Quiénes somos",
  numero: "+30",
  numeroLabel: "Años de experiencia",
  titulo: ["MÁS DE 30 AÑOS", "SACANDO PLAGAS."],
  texto:
    "Tenemos más de 30 años de experiencia en fumigación y control de plagas. Trabajamos en toda la Capital Federal y alrededores, las 24 horas, los 7 días.",
  historia: "", // TODO: dato del cliente — historia completa de la empresa. Vacío = no se muestra.
  datos: [
    { valor: "CABA + GBA", label: "Zona de cobertura" },
    { valor: "24 / 7", label: "Guardia permanente" },
    { valor: "7 plagas", label: "Con método propio" },
  ],
};

export const faq = {
  etiqueta: "Preguntas frecuentes",
  titulo: ["LO QUE NOS", "PREGUNTAN SIEMPRE."],
  // TODO: validar las respuestas con el cliente.
  items: [
    {
      pregunta: "¿Atienden de noche y los fines de semana?",
      respuesta: "Sí. Atendemos las 24 horas, los 7 días, también feriados.",
    },
    {
      pregunta: "¿Tengo que salir de casa durante el servicio?",
      respuesta: "Depende del tratamiento. En muchos casos no hace falta; te lo decimos antes de empezar.",
    },
    {
      pregunta: "¿Es seguro para chicos y mascotas?",
      respuesta:
        "Elegimos el producto según el lugar. Para ambientes sensibles tenemos fumigación ecológica, y te explicamos los cuidados antes y después.",
    },
    {
      pregunta: "¿Cuánto tarda en hacer efecto?",
      respuesta: "Depende de la plaga y del tratamiento. Te damos los tiempos en el diagnóstico.",
    },
    {
      pregunta: "¿Entregan certificado?",
      respuesta: "Sí. Al terminar te dejamos el certificado del servicio.",
    },
    {
      pregunta: "¿Cómo pido un presupuesto?",
      respuesta: "Escribinos por WhatsApp con la plaga, el lugar y, si podés, una foto.",
    },
  ],
};

export const cierre = {
  titulo: ["¿TENÉS UNA PLAGA", "AHORA?"],
  texto: "Escribinos y vamos. Día y noche, en CABA y alrededores.",
  ctaWhatsapp: "WhatsApp",
  ctaLlamar: "Llamar",
};

export const ubicacion = {
  etiqueta: "Dónde estamos",
  aclaracion: `Es nuestra base: el servicio lo hacemos a domicilio en ${contacto.zona}.`,
  mapaTitulo: `Mapa de la ubicación de ${marca.nombre}`,
};

export const footer = {
  marca: marca.nombre.toUpperCase(),
  marcaRoja: marca.eslogan.toUpperCase(),
  bajada: "Control de plagas · Día y noche",
  legal: `${marca.nombre} · ${marca.eslogan} · CABA y alrededores`,
};
