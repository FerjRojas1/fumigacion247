import {
  contacto,
  faq,
  marca,
  nombresAlternativos,
  paginasPlagas,
  paginasServicios,
  rutaPlaga,
  rutaServicio,
  seo,
  siteUrl,
  zonas,
  type PaginaDetalle,
} from "@/content";
import { instagramLink, tiktokLink } from "@/lib/links";

/** Identificadores estables: las páginas internas apuntan al mismo negocio y al mismo sitio. */
const idNegocio = `${siteUrl}/#negocio`;
const idSitio = `${siteUrl}/#sitio`;

const { calle, barrio } = contacto.direccion;
const coordenadas = { lat: -34.5994645, lng: -58.4025271 }; // Larrea 786 (OpenStreetMap)

const negocio = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": idNegocio,
  name: `${marca.nombre} ${marca.eslogan}`,
  alternateName: [marca.nombre, ...nombresAlternativos],
  slogan: marca.eslogan,
  description: seo.description,
  url: `${siteUrl}/`,
  image: `${siteUrl}/opengraph-image.png`,
  logo: `${siteUrl}/apple-icon.png`,
  // El número no se muestra en la página, pero sí se informa a los buscadores.
  telephone: `+${contacto.numero}`,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: calle,
    addressLocality: "Ciudad Autónoma de Buenos Aires",
    addressRegion: "CABA",
    addressCountry: "AR",
  },
  geo: { "@type": "GeoCoordinates", latitude: coordenadas.lat, longitude: coordenadas.lng },
  hasMap: `https://www.google.com/maps?q=${encodeURIComponent(`${calle}, ${barrio}, Buenos Aires, Argentina`)}`,
  sameAs: [contacto.instagram && instagramLink(), contacto.tiktok && tiktokLink()].filter(Boolean),
  areaServed: [
    { "@type": "City", name: "Ciudad Autónoma de Buenos Aires" },
    { "@type": "AdministrativeArea", name: "Gran Buenos Aires" },
    ...zonas.caba.map((name) => ({ "@type": "Place", name: `${name}, CABA` })),
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  knowsAbout: [
    "Fumigaciones 24 horas",
    "Fumigación",
    "Desinsectación",
    "Desratización",
    "Control de plagas",
    "Limpieza de tanques de agua",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Fumigaciones y control de plagas 24 horas",
    itemListElement: [
      ...paginasServicios.map((p) => oferta(p, rutaServicio(p.slug))),
      ...paginasPlagas.map((p) => oferta(p, rutaPlaga(p.slug))),
    ],
  },
};

function oferta(p: PaginaDetalle, ruta: string) {
  return { "@type": "Offer", itemOffered: { "@type": "Service", name: p.title, url: `${siteUrl}${ruta}` } };
}

const sitio = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": idSitio,
  url: `${siteUrl}/`,
  name: `${marca.nombre} ${marca.eslogan}`,
  alternateName: nombresAlternativos,
  inLanguage: "es-AR",
  publisher: { "@id": idNegocio },
};

const preguntasFrecuentes = (items: { pregunta: string; respuesta: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.pregunta,
    acceptedAnswer: { "@type": "Answer", text: f.respuesta },
  })),
});

const json = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");

function Script({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(data) }} />;
}

/** Datos estructurados de la home: negocio, sitio y preguntas frecuentes. */
export function JsonLd() {
  return (
    <>
      <Script data={negocio} />
      <Script data={sitio} />
      <Script data={preguntasFrecuentes(faq.items)} />
    </>
  );
}

/** Datos estructurados de una página de plaga o servicio: servicio, migas de pan y sus preguntas. */
export function JsonLdDetalle({ pagina, ruta, seccion }: { pagina: PaginaDetalle; ruta: string; seccion: string }) {
  const url = `${siteUrl}${ruta}`;
  const servicio = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: pagina.title,
    serviceType: pagina.nombre,
    description: pagina.descripcion,
    url,
    provider: { "@id": idNegocio },
    areaServed: [
      { "@type": "City", name: "Ciudad Autónoma de Buenos Aires" },
      { "@type": "AdministrativeArea", name: "Gran Buenos Aires" },
    ],
    hoursAvailable: negocio.openingHoursSpecification,
  };
  const migas = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: seccion },
      { "@type": "ListItem", position: 3, name: pagina.nombre, item: url },
    ],
  };
  return (
    <>
      <Script data={servicio} />
      <Script data={migas} />
      <Script data={preguntasFrecuentes(pagina.faq)} />
    </>
  );
}
