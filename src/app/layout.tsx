import type { Metadata, Viewport } from "next";
import { Big_Shoulders, IBM_Plex_Mono, Inter } from "next/font/google";
import { ScrollAlInicio } from "@/components/ScrollAlInicio";
import { marca, seo, siteUrl } from "@/content";
import { openGraphBase } from "@/lib/metadata";
import "./globals.css";

// "Big Shoulders Display" hoy se publica como "Big Shoulders" con eje de tamaño óptico:
// en títulos grandes usa automáticamente el corte Display.
const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-big-shoulders",
  display: "swap",
  adjustFontFallback: false,
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const verificacionGoogle = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Las páginas internas definen solo su título; la plantilla le suma la marca.
  title: { default: seo.title, template: `%s · ${seo.sufijo}` },
  description: seo.description,
  applicationName: `${marca.nombre} ${marca.eslogan}`,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    ...openGraphBase,
    title: seo.title,
    description: seo.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
  ...(verificacionGoogle && { verification: { google: verificacionGoogle } }),
};

export const viewport: Viewport = {
  themeColor: "#070707",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior: al cambiar de página Next salta arriba sin la animación del smooth (que queda para las anclas).
    <html
      lang="es-AR"
      data-scroll-behavior="smooth"
      className={`${bigShoulders.variable} ${plexMono.variable} ${inter.variable} antialiased`}
    >
      <body>
        <ScrollAlInicio />
        {children}
      </body>
    </html>
  );
}
