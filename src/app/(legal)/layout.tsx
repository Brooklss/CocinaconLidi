import type { Metadata } from "next";
import { SITE_URL, asset } from "@/lib/config";
import "@/components/sites/cocinaconconchi/legal.css";
import "@/components/sites/cocinaconconchi/fx.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: { url: asset("favicon.svg"), type: "image/svg+xml" } },
};

/** Root layout of the legal pages: the source serves them with a different stylesheet and fonts. */
export default function LegalLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body className="big">{children}</body>
    </html>
  );
}
