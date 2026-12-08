import type { Metadata } from "next";
import { HomePage } from "@/components/sites/cocinaconconchi/home-page";
import { BRAND, COVER_IMAGE, PRICE, SITE_URL, asset } from "@/lib/config";
import { BOOK_TITLE } from "@/components/sites/cocinaconconchi/content";

const title = `${BOOK_TITLE} — 100 recetas de pueblo de la Sierra de Gredos`;
const description =
  "Cocido, lentejas, tortilla, torrijas… 100 recetas de la cocina castellana de siempre, con foto, medidas exactas y qué hacer si algo sale mal.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, images: [asset("og-0f87db69.jpg")], locale: "es_ES", url: "/" },
  twitter: { card: "summary_large_image" },
  other: { "og:type": "product" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: BOOK_TITLE,
  description,
  image: [new URL(asset(COVER_IMAGE), SITE_URL).toString()],
  brand: { "@type": "Brand", name: `${BRAND} · El recetario` },
  offers: {
    "@type": "Offer",
    price: PRICE.amount,
    priceCurrency: PRICE.currency,
    availability: "https://schema.org/InStock",
    url: new URL("/", SITE_URL).toString(),
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomePage />
    </>
  );
}
