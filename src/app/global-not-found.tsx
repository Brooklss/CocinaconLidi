import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/sites/cocinaconconchi/legal-shell";
import { asset } from "@/lib/config";
import { BOOK_TITLE } from "@/components/sites/cocinaconconchi/content";
import "@/components/sites/cocinaconconchi/legal.css";
import "@/components/sites/cocinaconconchi/fx.css";

export const metadata: Metadata = {
  title: `Esta página no existe — ${BOOK_TITLE}`,
  description: "Esta página no existe",
  icons: { icon: { url: asset("favicon.svg"), type: "image/svg+xml" } },
};

/** The source's 404: the legal-page frame with a link back to the book. */
export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body className="big">
        <LegalShell title="Esta página no existe">
          <p>
            Esta página no existe. <Link href="/">Volver al recetario</Link>.
          </p>
        </LegalShell>
      </body>
    </html>
  );
}
