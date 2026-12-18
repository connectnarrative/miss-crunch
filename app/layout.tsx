import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://misscrunch.vercel.app"),
  title: "Miss Crunch | Fritos Food Delivery in Cartagena",
  description: "Order homemade Cartagena fritos: deditos, empanadas, papas rellenas and carimañolas. Same-day delivery, private villa brunch and Saturday specials.",
  keywords: ["fritos food delivery in Cartagena", "fritos Cartagena", "empanadas Cartagena", "comida a domicilio Cartagena", "brunch privado Cartagena"],
  openGraph: {
    title: "Miss Crunch — Cartagena hace crunch",
    description: "Fritos costeños hechos en casa y entregados en Cartagena.",
    images: ["/assets/table-feast.jpg"],
    locale: "es_CO",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Miss Crunch — Cartagena hace crunch", description: "Homemade fritos delivered in Cartagena.", images: ["/assets/table-feast.jpg"] },
  robots: { index: true, follow: true },
  other: { "codex-preview": "development" },
  icons: { icon: "/assets/logo-light.png", shortcut: "/assets/logo-light.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org", "@type": ["FoodEstablishment", "LocalBusiness"], name: "Miss Crunch", image: "https://misscrunch.vercel.app/assets/table-feast.jpg",
    url: "https://misscrunch.vercel.app", description: "Homemade fritos food delivery and ready-to-cook meal kits in Cartagena, Colombia.", servesCuisine: ["Colombian", "Cartagena", "Fritos"],
    telephone: "+57 324 640 2930", email: "misscrunchctg@gmail.com", address: { "@type": "PostalAddress", addressLocality: "Cartagena", addressRegion: "Bolívar", addressCountry: "CO" },
    areaServed: { "@type": "City", name: "Cartagena de Indias" }, priceRange: "COP 32,000-160,000", sameAs: ["https://www.instagram.com/misscrunch.co/"],
    hasMenu: "https://misscrunch.vercel.app/shop", acceptsReservations: true
  };
  return <html lang="es"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /></body></html>;
}
