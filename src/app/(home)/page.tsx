import type { Metadata } from "next";
import { HomePage } from "@/components/sites/cocinaconconchi/home-page";
import { PRICE, SITE_URL, asset } from "@/lib/config";

const title = "Grandma Conchi's Recipe Book — 100 village recipes from the Sierra de Gredos";
const description =
  "Cocido, lentils, tortilla, torrijas… 100 classic Castilian recipes, each with a photo, exact measurements and what to do if something goes wrong.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, images: [asset("og-0f87db69.jpg")], locale: "en_GB", url: "/" },
  twitter: { card: "summary_large_image" },
  other: { "og:type": "product" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Grandma Conchi's Recipe Book",
  description,
  image: [new URL(asset("cover-1.jpg"), SITE_URL).toString()],
  brand: { "@type": "Brand", name: "Cocina con Conchi · The recipe book" },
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
