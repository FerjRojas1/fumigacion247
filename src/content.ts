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

/** Dominio oficial: es la única URL que Google debe indexar (canonical, sitemap, JSON-LD). */
const dominio = "https://www.jackblackfumigaciones24hs.com";

/** URL pública del sitio. NEXT_PUBLIC_SITE_URL tiene prioridad; si no está, en producción
 *  se usa el dominio oficial (nunca la URL de vercel.app) y en desarrollo, localhost. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.NODE_ENV === "production" ? dominio : "http://localhost:3000")
).replace(/\/$/, "");

/** Marca: el nombre va en hueso y el eslogan, en rojo. */
export const marca = {
  nombre: "Jack Black",
  eslogan: "Fumigaciones 24/7",
};

/** Variantes del nombre con las que nos buscan: van a los datos estructurados para Google. */
export const nombresAlternativos = [
  "Jack Black Fumigaciones",
  "Jack Black Fumigaciones 24/7",
  "Jack Black Fumigaciones 24 horas",
  "Jack Black Fumigaciones 24hs",
  "Jack Black 24/7",
];

export const seo = {
  title: `${marca.nombre} Fumigaciones 24 horas · Fumigación 24/7 en CABA y GBA`,
  description: `${marca.nombre} Fumigaciones 24/7: fumigaciones las 24 horas, los 7 días, también urgencias y feriados. Cucarachas, ratas, chinches y más en CABA y GBA.`,
  /** Sufijo de los títulos de las páginas internas. */
  sufijo: `${marca.nombre} Fumigaciones`,
};

/** Mensajes prearmados de WhatsApp. Cada uno termina con un emoji referido a la consulta;
 *  los emojis de servicios, plagas y presupuestos están en el campo `emoji` de cada ítem. */
export const mensajes = {
  general: "Hola, tengo una plaga y quiero consultar 🐛",
  otraPlaga: "Hola, tengo otra plaga y te mando una foto 📸",
  presupuesto: (para: string, emoji: string) => `Hola, quiero pedir un presupuesto para ${para} ${emoji}`,
};

export const nav = [
  // Con "/" adelante para que funcionen también desde las páginas de plagas y servicios.
  { label: "Servicios", href: "/#servicios" },
  { label: "Plagas", href: "/#plagas" },
  { label: "Quiénes somos", href: "/#nosotros" },
];

export const hero = {
  etiqueta: "Fumigaciones 24 horas · CABA y GBA",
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
  cta: "Ver más",
  items: [
    { slug: "fumigaciones", nombre: "Fumigaciones", emoji: "💨", descripcion: "Tratamiento integral para casas, comercios y edificios." },
    {
      slug: "fumigacion-ecologica", nombre: "Fumigaciones ecológicas",
      emoji: "♻️",
      descripcion: "Productos de bajo impacto para ambientes con chicos, mascotas o alimentos.",
      acento: "verde",
    },
    { slug: "desinsectacion", nombre: "Desinsectaciones", emoji: "🐜", descripcion: "Cucarachas, hormigas, pulgas, chinches y otros insectos." },
    { slug: "desratizacion", nombre: "Desratizaciones", emoji: "🐀", descripcion: "Ratas y ratones: cebos, tramperas y cierre de accesos." },
    { slug: "control-de-plagas", nombre: "Control de plagas", emoji: "🛡️", descripcion: "Planes preventivos con visitas periódicas y certificado." },
    {
      slug: "limpieza-de-tanques", nombre: "Limpieza de tanques de agua",
      emoji: "💧",
      descripcion: "Limpieza y desinfección para casas, comercios y consorcios.",
      acento: "celeste",
    },
  ] as { slug: string; nombre: string; emoji: string; descripcion: string; acento?: AcentoServicio }[],
};

export const fraseMarca = {
  lineas: ["LA PLAGA", "NO ESPERA.", "NOSOTROS", "TAMPOCO."],
  rojasDesde: 2, // índice desde el que las líneas van en rojo
};

export const plagas = {
  etiqueta: "Plagas que controlamos",
  titulo: ["UNA PLAGA,", "UN ESPECIALISTA."],
  texto: "Cada plaga tiene su método. Elegí la tuya y escribinos: te respondemos a cualquier hora.",
  cta: "Ver más",
  items: [
    // Chinches, pulgas y avispas no tienen emoji propio: se usa el más cercano.
    { id: "cucaracha", slug: "cucarachas", nombre: "Cucarachas", emoji: "🪳", escala: 0.7, linea: "Gel y cebos en grietas, cocina y baños." },
    { id: "rata", slug: "ratas", nombre: "Ratas", emoji: "🐀", escala: 0.76, linea: "Cebos, tramperas y cierre de accesos." },
    { id: "chinche", slug: "chinches", nombre: "Chinches", emoji: "🛏️", escala: 0.7, linea: "Colchones, camas, muebles y ambientes." },
    { id: "pulga", slug: "pulgas", nombre: "Pulgas", emoji: "🐾", escala: 0.74, linea: "Pisos, alfombras y zonas de mascotas." },
    { id: "avispa", slug: "avispas", nombre: "Avispas", emoji: "🐝", escala: 0.74, linea: "Retiro del avispero sin que te expongas." },
    { id: "abeja", slug: "abejas", nombre: "Abejas", emoji: "🍯", escala: 0.74, linea: "Manejo seguro del enjambre." },
    { id: "murcielago", slug: "murcielagos", nombre: "Murciélagos", emoji: "🦇", escala: 0.82, linea: "Retiro de la colonia y cierre de accesos." },
  ] satisfies { id: PlagaId; slug: string; nombre: string; emoji: string; escala: number; linea: string }[],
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
    "Tenemos más de 30 años de experiencia en fumigación y control de plagas. Hacemos fumigaciones las 24 horas, los 7 días, en toda la Capital Federal y el Gran Buenos Aires, también de urgencia.",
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
      pregunta: "¿Hacen fumigaciones de urgencia las 24 horas?",
      respuesta:
        "Sí. Tenemos guardia las 24 horas, los 7 días. Si tenés una urgencia de noche, un fin de semana o un feriado, escribinos por WhatsApp o llamanos y coordinamos la visita.",
    },
    {
      pregunta: "¿En qué zonas trabajan?",
      respuesta:
        "En toda la Ciudad de Buenos Aires y en el Gran Buenos Aires. Nuestra base está en Balvanera y vamos a domicilio: casas, departamentos, comercios, oficinas y edificios.",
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
  aclaracion: "Es nuestra base: el servicio lo hacemos a domicilio en CABA y Gran Buenos Aires.",
  mapaTitulo: `Mapa de la ubicación de ${marca.nombre}`,
};

export const footer = {
  marca: marca.nombre.toUpperCase(),
  marcaRoja: marca.eslogan.toUpperCase(),
  bajada: "Control de plagas · Día y noche",
  legal: `${marca.nombre} · ${marca.eslogan} · CABA y alrededores`,
  plagas: "Plagas",
  servicios: "Servicios",
};

// ─────────────────────────────────────────────────────────────
// Páginas de detalle por plaga (/plagas/...) y por servicio (/servicios/...).
// Cada una responde una búsqueda concreta en Google ("fumigación de chinches 24 horas").
// TODO: validar los textos con el cliente, igual que las preguntas frecuentes.
// ─────────────────────────────────────────────────────────────

export type SeccionDetalle = { titulo: string; texto?: string; items?: string[] };

export type PaginaDetalle = {
  slug: string;
  /** Nombre corto para breadcrumb, links y mensaje de WhatsApp. */
  nombre: string;
  emoji: string;
  /** H1 en dos renglones: [hueso, rojo]. */
  h1: [string, string];
  /** Título para Google (se le suma el sufijo de la marca). */
  title: string;
  /** Meta description: hasta ~155 caracteres. */
  descripcion: string;
  intro: string;
  secciones: SeccionDetalle[];
  faq: { pregunta: string; respuesta: string }[];
  /** Ilustración de la plaga (solo en páginas de plagas). */
  plagaId?: PlagaId;
};

export const detalle = {
  guardia: "Guardia 24 horas · Los 7 días",
  inicio: "Inicio",
  plagasTitulo: "Otras plagas que controlamos",
  serviciosTitulo: "Nuestros servicios",
  faqTitulo: "Preguntas frecuentes",
};

export const paginasPlagas: PaginaDetalle[] = [
  {
    slug: "cucarachas",
    nombre: "Cucarachas",
    emoji: "🪳",
    plagaId: "cucaracha",
    h1: ["FUMIGACIÓN DE CUCARACHAS", "24 HORAS"],
    title: "Fumigación de cucarachas 24 horas en CABA y GBA",
    descripcion:
      "Fumigación de cucarachas las 24 horas en CABA y GBA. Gel y cebos en cocinas, baños y grietas, para casas, comercios y edificios. Escribinos por WhatsApp.",
    intro:
      "Las cucarachas se esconden de día en grietas, motores de heladera y desagües, y salen de noche. Por eso cuando ves una, suele haber muchas más. Vamos las 24 horas a casas, departamentos, comercios gastronómicos y edificios de CABA y GBA.",
    secciones: [
      {
        titulo: "Señales de que hay cucarachas",
        items: [
          "Las ves de noche al prender la luz de la cocina o el baño.",
          "Puntitos negros (excremento) en alacenas, cajones o detrás de electrodomésticos.",
          "Ootecas: cápsulas marrones donde ponen los huevos.",
          "Olor rancio en lugares cerrados.",
        ],
      },
      {
        titulo: "Cómo lo tratamos",
        texto:
          "Aplicamos gel y cebos en los puntos donde se esconden y anidan, y tratamos grietas, zócalos y desagües. En la mayoría de los casos no hace falta que salgas de casa ni que vacíes la cocina. Si la infestación es grande, programamos un repaso.",
      },
      {
        titulo: "Para quién",
        texto:
          "Hogares, restaurantes, bares, rotiserías, almacenes, oficinas y consorcios. A los comercios les dejamos el certificado del servicio.",
      },
    ],
    faq: [
      {
        pregunta: "¿Cuánto tarda en hacer efecto la fumigación de cucarachas?",
        respuesta:
          "Desde los primeros días vas a ver menos. El gel actúa en cadena dentro del nido, así que el resultado completo se ve con el paso de los días. Te damos los tiempos según tu caso.",
      },
      {
        pregunta: "¿Puedo fumigar cucarachas de noche?",
        respuesta: "Sí. Trabajamos las 24 horas, así que podemos ir de noche o fuera del horario de tu comercio.",
      },
    ],
  },
  {
    slug: "ratas",
    nombre: "Ratas",
    emoji: "🐀",
    plagaId: "rata",
    h1: ["CONTROL DE RATAS", "24 HORAS"],
    title: "Control de ratas y ratones 24 horas en CABA y GBA",
    descripcion:
      "Desratización las 24 horas en CABA y GBA: cebos, tramperas y cierre de accesos para ratas y ratones en casas, comercios y edificios. Escribinos.",
    intro:
      "Ratas y ratones entran por huecos muy chicos, roen cables y contaminan alimentos. Hay que actuar rápido. Hacemos desratizaciones las 24 horas en CABA y GBA y, además de eliminarlos, buscamos por dónde entran.",
    secciones: [
      {
        titulo: "Señales de ratas o ratones",
        items: [
          "Excremento con forma de grano de arroz alargado.",
          "Ruidos de noche en techos, paredes o cielorrasos.",
          "Cables, bolsas o madera roídos.",
          "Manchas de grasa en zócalos y caminos que se repiten.",
        ],
      },
      {
        titulo: "Cómo lo tratamos",
        texto:
          "Ubicamos cebos en estaciones seguras y tramperas en los lugares de paso, y te indicamos qué accesos cerrar. En comercios, depósitos y consorcios armamos un plan de control con visitas periódicas y registro de las estaciones.",
      },
      {
        titulo: "Cuidado de chicos y mascotas",
        texto:
          "Los cebos van dentro de estaciones cerradas, en lugares donde no lleguen chicos ni mascotas. Te explicamos dónde quedó cada una.",
      },
    ],
    faq: [
      {
        pregunta: "¿Cuántas visitas hacen falta para sacar las ratas?",
        respuesta:
          "Depende del tamaño de la población y de los accesos. Por lo general hacemos un tratamiento inicial y un control posterior para revisar las estaciones.",
      },
      {
        pregunta: "¿Hacen desratización en edificios y consorcios?",
        respuesta: "Sí. Trabajamos en espacios comunes, cocheras, sótanos y salas de máquinas, con certificado.",
      },
    ],
  },
  {
    slug: "chinches",
    nombre: "Chinches",
    emoji: "🛏️",
    plagaId: "chinche",
    h1: ["FUMIGACIÓN DE CHINCHES", "24 HORAS"],
    title: "Fumigación de chinches 24 horas en CABA y GBA",
    descripcion:
      "Fumigación de chinches de cama las 24 horas en CABA y GBA. Tratamiento de colchones, camas, muebles y ambientes en casas, hoteles y hostels.",
    intro:
      "Las chinches de cama se esconden en costuras de colchones, respaldos y enchufes, y pican de noche. No tienen que ver con la limpieza: viajan en valijas, ropa y muebles usados. Vamos las 24 horas en CABA y GBA.",
    secciones: [
      {
        titulo: "Señales de chinches de cama",
        items: [
          "Picaduras en fila o en grupo al despertarte.",
          "Manchitas de sangre o puntos negros en sábanas y colchón.",
          "Chinches chatas y marrones en costuras, listones y respaldos.",
        ],
      },
      {
        titulo: "Cómo lo tratamos",
        texto:
          "Revisamos camas, colchones, muebles y zócalos, y tratamos todos los escondites. Antes de ir te decimos cómo preparar el ambiente (ropa de cama, placares). Programamos un segundo tratamiento para cortar el ciclo de los huevos.",
      },
      {
        titulo: "Para quién",
        texto: "Casas y departamentos, hoteles, hostels, residencias y alquileres temporarios.",
      },
    ],
    faq: [
      {
        pregunta: "¿Tengo que tirar el colchón si tengo chinches?",
        respuesta: "En general no. Con el tratamiento adecuado se puede recuperar. Lo evaluamos en la visita.",
      },
      {
        pregunta: "¿Por qué hacen falta dos tratamientos?",
        respuesta:
          "Porque los huevos son más resistentes. El segundo tratamiento elimina las chinches que nacieron después del primero.",
      },
    ],
  },
  {
    slug: "pulgas",
    nombre: "Pulgas",
    emoji: "🐾",
    plagaId: "pulga",
    h1: ["FUMIGACIÓN DE PULGAS", "24 HORAS"],
    title: "Fumigación de pulgas 24 horas en CABA y GBA",
    descripcion:
      "Fumigación de pulgas las 24 horas en CABA y GBA: pisos, alfombras, patios y zonas de mascotas. Productos elegidos para hogares con chicos y animales.",
    intro:
      "Las pulgas se multiplican rápido en alfombras, sillones, patios y donde duermen las mascotas. Las adultas son solo una parte: los huevos y las larvas están en el ambiente. Fumigamos las 24 horas en CABA y GBA.",
    secciones: [
      {
        titulo: "Señales de pulgas",
        items: [
          "Picaduras en tobillos y piernas.",
          "Tu mascota se rasca más de lo normal.",
          "Puntitos que saltan en pisos, alfombras o la cama del perro o el gato.",
        ],
      },
      {
        titulo: "Cómo lo tratamos",
        texto:
          "Tratamos pisos, alfombras, rincones, patios y zonas de descanso de las mascotas. Te recomendamos tratar a los animales con el veterinario al mismo tiempo, así no vuelven.",
      },
      {
        titulo: "Chicos y mascotas",
        texto:
          "Elegimos el producto según el lugar y te decimos cuánto tiempo esperar antes de que vuelvan chicos y animales al ambiente tratado.",
      },
    ],
    faq: [
      {
        pregunta: "¿Tengo que sacar a mi mascota durante la fumigación?",
        respuesta: "Sí, durante la aplicación y el tiempo de espera que te indicamos. Después puede volver.",
      },
      {
        pregunta: "¿Fumigan patios y jardines por pulgas?",
        respuesta: "Sí. Tratamos patios, jardines y terrazas, donde las pulgas suelen esconderse.",
      },
    ],
  },
  {
    slug: "avispas",
    nombre: "Avispas",
    emoji: "🐝",
    plagaId: "avispa",
    h1: ["RETIRO DE AVISPEROS", "24 HORAS"],
    title: "Retiro de avisperos 24 horas en CABA y GBA",
    descripcion:
      "Retiro de avisperos las 24 horas en CABA y GBA. Eliminamos el nido de forma segura en techos, balcones, árboles y persianas, sin que te expongas.",
    intro:
      "Un avispero cerca de una ventana, un balcón o una persiana es un riesgo, sobre todo si hay chicos o alérgicos en la casa. No intentes sacarlo vos: vamos las 24 horas en CABA y GBA con el equipo de protección adecuado.",
    secciones: [
      {
        titulo: "Dónde suelen armar el nido",
        items: [
          "Cajones de persianas y aleros.",
          "Balcones, terrazas y techos.",
          "Árboles, cercos y huecos en paredes.",
        ],
      },
      {
        titulo: "Cómo lo hacemos",
        texto:
          "Tratamos y retiramos el avispero con equipo de protección, y revisamos que no queden nidos cerca. Es mejor hacerlo temprano a la mañana o a la noche, cuando las avispas están dentro del nido: por eso nuestra guardia 24 horas es clave.",
      },
    ],
    faq: [
      {
        pregunta: "¿Puedo sacar el avispero yo mismo?",
        respuesta:
          "No te lo recomendamos. Si se alteran, las avispas atacan en grupo y pueden picar muchas veces. Es más seguro que lo haga alguien con equipo.",
      },
      {
        pregunta: "¿Vuelven las avispas después de sacar el nido?",
        respuesta: "Al retirar el nido, la colonia se va. Te avisamos si vemos lugares donde podrían volver a armarlo.",
      },
    ],
  },
  {
    slug: "abejas",
    nombre: "Abejas",
    emoji: "🍯",
    plagaId: "abeja",
    h1: ["RETIRO DE ENJAMBRES", "DE ABEJAS 24 HORAS"],
    title: "Retiro de enjambres de abejas 24 horas en CABA",
    descripcion:
      "Retiro seguro de enjambres de abejas las 24 horas en CABA y GBA: paredes, techos, árboles y persianas. Manejo cuidadoso del enjambre.",
    intro:
      "Un enjambre de abejas puede instalarse en un techo, una pared o un árbol de un día para el otro. Las abejas son importantes y hay que manejarlas con cuidado. Vamos las 24 horas en CABA y GBA.",
    secciones: [
      {
        titulo: "Cuándo llamarnos",
        items: [
          "Ves una nube de abejas o un racimo colgando de una rama o un alero.",
          "Entran y salen abejas de un hueco en la pared, el techo o una persiana.",
          "Escuchás zumbido dentro de una pared.",
        ],
      },
      {
        titulo: "Cómo lo hacemos",
        texto:
          "Evaluamos dónde está el enjambre y hacemos un manejo seguro, con equipo de protección. Si el panal está dentro de una pared o un techo, te explicamos qué hace falta para retirarlo y cerrar el acceso.",
      },
    ],
    faq: [
      {
        pregunta: "¿Es peligroso un enjambre de abejas?",
        respuesta:
          "Un enjambre en tránsito suele ser tranquilo, pero si se instala y se siente amenazado puede defenderse. Mantené distancia y no lo molestes hasta que lleguemos.",
      },
      {
        pregunta: "¿Retiran panales dentro de paredes?",
        respuesta: "Sí. Lo evaluamos en la visita y te decimos cómo vamos a trabajar.",
      },
    ],
  },
  {
    slug: "murcielagos",
    nombre: "Murciélagos",
    emoji: "🦇",
    plagaId: "murcielago",
    h1: ["CONTROL DE MURCIÉLAGOS", "24 HORAS"],
    title: "Control de murciélagos 24 horas en CABA y GBA",
    descripcion:
      "Control de murciélagos las 24 horas en CABA y GBA: retiro de la colonia de techos, entretechos y persianas y cierre de accesos para que no vuelvan.",
    intro:
      "Los murciélagos se instalan en entretechos, cajones de persianas y huecos de paredes. Dejan olor, ruidos y excremento. Hacemos el retiro de la colonia y el cierre de accesos las 24 horas, en CABA y GBA.",
    secciones: [
      {
        titulo: "Señales de murciélagos",
        items: [
          "Ruidos o chillidos al atardecer en techos o persianas.",
          "Excremento acumulado debajo de un hueco o alero.",
          "Manchas oscuras alrededor de rendijas.",
        ],
      },
      {
        titulo: "Cómo lo hacemos",
        texto:
          "Identificamos por dónde entran y salen, hacemos que la colonia se vaya y cerramos los accesos para que no vuelvan. Te recomendamos no tocarlos con las manos.",
      },
    ],
    faq: [
      {
        pregunta: "¿Qué hago si entró un murciélago a casa?",
        respuesta:
          "Cerrá las puertas de esa habitación, abrí la ventana y apagá la luz. Si no sale, escribinos. No lo agarres con las manos.",
      },
      {
        pregunta: "¿Cómo evitan que vuelvan?",
        respuesta: "Cerrando los huecos por donde entran, una vez que la colonia se fue.",
      },
    ],
  },
];

export const paginasServicios: PaginaDetalle[] = [
  {
    slug: "fumigaciones",
    nombre: "Fumigaciones",
    emoji: "💨",
    h1: ["FUMIGACIONES", "24 HORAS"],
    title: "Fumigaciones 24 horas en CABA y GBA",
    descripcion:
      "Fumigaciones las 24 horas, los 7 días, en CABA y GBA: casas, departamentos, comercios y edificios. Diagnóstico, tratamiento y seguimiento. También urgencias.",
    intro:
      "Una fumigación bien hecha empieza por saber qué plaga hay y dónde se esconde. Revisamos el lugar, elegimos el tratamiento y lo aplicamos donde hace falta. Trabajamos las 24 horas, los 7 días, en CABA y GBA.",
    secciones: [
      {
        titulo: "Qué incluye",
        items: [
          "Diagnóstico del lugar y de la plaga.",
          "Tratamiento con el producto y el método adecuados.",
          "Indicaciones de cuidado antes y después.",
          "Seguimiento si la plaga lo necesita.",
        ],
      },
      {
        titulo: "Dónde fumigamos",
        texto:
          "Casas, departamentos, comercios, oficinas, depósitos y edificios completos. En consorcios coordinamos los horarios para molestar lo menos posible a los vecinos.",
      },
      {
        titulo: "A cualquier hora",
        texto:
          "Las plagas no esperan al lunes. Atendemos de día, de noche, fines de semana y feriados, también urgencias.",
      },
      {
        titulo: "Cuidados",
        texto:
          "Según el producto, te pedimos guardar alimentos, ventilar o salir un rato. Antes de empezar te decimos qué hacer y cuánto esperar.",
      },
    ],
    faq: [
      {
        pregunta: "¿Cuánto dura una fumigación?",
        respuesta:
          "Depende del tamaño del lugar y de la plaga. Un departamento suele llevar menos de una hora. Te lo confirmamos antes de ir.",
      },
      {
        pregunta: "¿Hacen fumigaciones de urgencia?",
        respuesta: "Sí. Trabajamos las 24 horas, los 7 días, incluso feriados, en CABA y GBA.",
      },
    ],
  },
  {
    slug: "fumigacion-ecologica",
    nombre: "Fumigación ecológica",
    emoji: "♻️",
    h1: ["FUMIGACIÓN ECOLÓGICA", "24 HORAS"],
    title: "Fumigación ecológica 24 horas en CABA y GBA",
    descripcion:
      "Fumigación ecológica las 24 horas en CABA y GBA: productos de bajo impacto para casas con chicos y mascotas, jardines de infantes y locales con alimentos.",
    intro:
      "Hay lugares donde el producto importa tanto como el resultado: casas con bebés, chicos o mascotas, jardines, geriátricos y comercios con alimentos. Para esos ambientes hacemos fumigación ecológica, las 24 horas, en CABA y GBA.",
    secciones: [
      {
        titulo: "Para qué lugares",
        items: [
          "Hogares con bebés, chicos o mascotas.",
          "Jardines de infantes, escuelas y geriátricos.",
          "Cocinas, restaurantes y locales con alimentos.",
          "Consultorios y oficinas.",
        ],
      },
      {
        titulo: "Cómo trabajamos",
        texto:
          "Elegimos productos de bajo impacto y métodos localizados, como el gel y los cebos, que se aplican solo donde está la plaga. Antes de empezar te explicamos los cuidados y los tiempos.",
      },
    ],
    faq: [
      {
        pregunta: "¿La fumigación ecológica es igual de efectiva?",
        respuesta:
          "Para la mayoría de las plagas, sí. Si en tu caso hace falta otro tratamiento, te lo decimos antes de empezar.",
      },
      {
        pregunta: "¿Tengo que salir de casa?",
        respuesta: "Muchas veces no. Depende del lugar y del producto. Te lo confirmamos en el diagnóstico.",
      },
    ],
  },
  {
    slug: "desinsectacion",
    nombre: "Desinsectación",
    emoji: "🐜",
    h1: ["DESINSECTACIÓN", "24 HORAS"],
    title: "Desinsectación 24 horas en CABA y GBA",
    descripcion:
      "Desinsectación las 24 horas en CABA y GBA: cucarachas, hormigas, pulgas, chinches, mosquitos y otros insectos en casas, comercios y edificios.",
    intro:
      "La desinsectación es el tratamiento para eliminar insectos rastreros y voladores: cucarachas, hormigas, pulgas, chinches, moscas y mosquitos. Cada insecto pide un método distinto. Lo hacemos las 24 horas en CABA y GBA.",
    secciones: [
      {
        titulo: "Insectos que tratamos",
        items: ["Cucarachas", "Hormigas", "Pulgas", "Chinches de cama", "Moscas y mosquitos", "Polillas y gorgojos"],
      },
      {
        titulo: "Cómo trabajamos",
        texto:
          "Primero identificamos el insecto y dónde anida. Después elegimos el método: gel, cebos, pulverización o tratamiento localizado. En comercios dejamos el certificado.",
      },
    ],
    faq: [
      {
        pregunta: "¿Qué diferencia hay entre desinsectación y fumigación?",
        respuesta:
          "Se usan casi como sinónimos. Desinsectación se refiere específicamente a eliminar insectos; fumigación es el término más general.",
      },
      {
        pregunta: "¿Cada cuánto conviene hacer una desinsectación?",
        respuesta:
          "Depende del lugar. En gastronomía y consorcios se suele hacer de forma periódica. Te armamos un plan según tu caso.",
      },
    ],
  },
  {
    slug: "desratizacion",
    nombre: "Desratización",
    emoji: "🐀",
    h1: ["DESRATIZACIÓN", "PARA EMPRESAS Y CONSORCIOS"],
    title: "Desratización para empresas y consorcios en CABA",
    descripcion:
      "Desratización para comercios, depósitos, empresas y consorcios en CABA y GBA: estaciones de cebo, control periódico y certificado. Guardia 24 horas.",
    intro:
      "En un comercio, un depósito o un edificio, una rata es un problema de higiene y también de habilitación. Armamos planes de desratización con estaciones de cebo, controles periódicos y certificado, con guardia las 24 horas en CABA y GBA.",
    secciones: [
      {
        titulo: "Qué incluye",
        items: [
          "Relevamiento de accesos y lugares de paso.",
          "Estaciones de cebo cerradas y señalizadas.",
          "Controles periódicos y reposición.",
          "Certificado del servicio.",
        ],
      },
      {
        titulo: "Para quién",
        texto:
          "Restaurantes, supermercados, depósitos, industrias, oficinas, consorcios, cocheras y hogares. Si es una casa, también vamos: mirá la página de ratas para más detalle.",
      },
    ],
    faq: [
      {
        pregunta: "¿Entregan certificado de desratización?",
        respuesta: "Sí. Al terminar cada servicio te dejamos el certificado.",
      },
      {
        pregunta: "¿Pueden trabajar fuera del horario del comercio?",
        respuesta: "Sí. Con la guardia 24 horas vamos de noche o temprano, sin frenar tu negocio.",
      },
    ],
  },
  {
    slug: "control-de-plagas",
    nombre: "Control de plagas",
    emoji: "🛡️",
    h1: ["CONTROL DE PLAGAS", "PREVENTIVO"],
    title: "Control de plagas preventivo en CABA y GBA",
    descripcion:
      "Planes de control de plagas con visitas periódicas y certificado para comercios, empresas y consorcios en CABA y GBA. Guardia de urgencias 24 horas.",
    intro:
      "Es mejor prevenir que salir corriendo. Con un plan de control de plagas visitamos tu comercio, empresa o edificio de forma periódica, revisamos, tratamos y te dejamos el certificado. Si surge una urgencia entre visitas, tenés guardia las 24 horas.",
    secciones: [
      {
        titulo: "Qué incluye el plan",
        items: [
          "Visitas periódicas según el tipo de lugar.",
          "Desinsectación y desratización.",
          "Registro de cada visita y certificado.",
          "Atención de urgencias las 24 horas.",
        ],
      },
      {
        titulo: "Para quién",
        texto: "Gastronomía, comercios, oficinas, depósitos, industrias, escuelas y consorcios.",
      },
    ],
    faq: [
      {
        pregunta: "¿Cada cuánto son las visitas?",
        respuesta: "Depende del rubro y del riesgo. Lo definimos con vos después de una primera visita.",
      },
      {
        pregunta: "¿Sirve para la habilitación del comercio?",
        respuesta: "Te dejamos el certificado de cada servicio, que es lo que suelen pedir.",
      },
    ],
  },
  {
    slug: "limpieza-de-tanques",
    nombre: "Limpieza de tanques de agua",
    emoji: "💧",
    h1: ["LIMPIEZA DE TANQUES", "DE AGUA"],
    title: "Limpieza de tanques de agua en CABA y GBA",
    descripcion:
      "Limpieza y desinfección de tanques de agua para casas, comercios y consorcios en CABA y GBA. Con certificado. Escribinos por WhatsApp.",
    intro:
      "El tanque acumula sedimentos, sarro y bacterias con el tiempo. Hacemos la limpieza y desinfección de tanques de agua y cisternas para casas, comercios y consorcios en CABA y GBA, con certificado.",
    secciones: [
      {
        titulo: "Qué hacemos",
        items: [
          "Vaciado y limpieza de paredes y fondo.",
          "Desinfección del tanque.",
          "Revisión de la tapa y el estado general.",
          "Certificado del servicio.",
        ],
      },
      {
        titulo: "Cada cuánto",
        texto:
          "Se recomienda limpiar los tanques de forma periódica, al menos una vez al año, y en consorcios con la frecuencia que pida la normativa. Te avisamos cuándo toca la próxima.",
      },
    ],
    faq: [
      {
        pregunta: "¿Cuánto tiempo nos quedamos sin agua?",
        respuesta: "Depende del tamaño del tanque. Coordinamos el horario para que la molestia sea la menor posible.",
      },
      {
        pregunta: "¿Hacen limpieza de tanques en consorcios?",
        respuesta: "Sí. Trabajamos con administraciones y dejamos el certificado para el consorcio.",
      },
    ],
  },
];

/** Rutas de las páginas de detalle (para links, sitemap y breadcrumbs). */
export const rutaPlaga = (slug: string) => `/plagas/${slug}`;
export const rutaServicio = (slug: string) => `/servicios/${slug}`;
