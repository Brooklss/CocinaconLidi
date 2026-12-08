import type { ReactNode } from "react";
import Link from "next/link";
import { BRAND, CONTACT_EMAIL, mailto } from "@/lib/config";
import { BOOK_TITLE } from "./content";

/** Contact address as a mail link, used inside legal copy. */
export function Mail() {
  return <a href={mailto()}>{CONTACT_EMAIL}</a>;
}

/**
 * Shared frame of /legal, /privacy, /refund, /terms and the 404: sticky top bar, the document, the dark footer.
 * The top-bar anchors (#inside, #about, #faq, #buy) are kept exactly as the source has them.
 */
export function LegalShell({
  title,
  children,
  aiNote = false,
  updated = true,
}: {
  title: string;
  children: ReactNode;
  aiNote?: boolean;
  updated?: boolean;
}) {
  return (
    <>
      <nav className="top">
        <div className="wrap">
          <Link className="brand" href="/">
            {BRAND} · El recetario
          </Link>
          <div className="links">
            <Link href="/#inside">Qué incluye</Link>
            <Link href="/#about">Sobre Conchi</Link>
            <Link href="/#faq">Preguntas</Link>
          </div>
          <Link className="btn" href="/#buy">
            Quiero el recetario
          </Link>
        </div>
      </nav>
      <main className="doc">
        <div className="narrow">
          <div className="kicker">{BOOK_TITLE}</div>
          <h1>{title}</h1>
          {children}
          {updated && (
            <p className="fine" style={{ marginTop: 40 }}>
              Última actualización: noviembre de 2026.
            </p>
          )}
        </div>
      </main>
      <footer>
        <div className="wrap">
          <div className="fl">
            <Link href="/terms">Condiciones de venta</Link>
            <Link href="/privacy">Privacidad</Link>
            <Link href="/refund">Devoluciones</Link>
            <a href={mailto()}>Contacto</a>
          </div>
          <p>
            © 2026 {BOOK_TITLE}. Vendedor: Payhip (merchant of record). ¿Dudas? <Mail />
          </p>
          <p className="fine" style={{ color: "#a99b88" }}>
            Contenido divulgativo. Los datos de seguridad alimentaria siguen las recomendaciones oficiales vigentes al escribir el libro. El pago lo gestiona Payhip: nunca vemos los datos de tu tarjeta.
          </p>
          {aiNote && (
            <p className="fine" style={{ color: "#a99b88" }}>
              Concepción Blázquez Nieto («Conchi») es un personaje creado con inteligencia artificial, igual que su imagen y su voz. Las fotografías de los platos también están generadas con inteligencia artificial. Las recetas son de la cocina tradicional española y se han revisado antes de publicarlas.
            </p>
          )}
        </div>
      </footer>
    </>
  );
}

export const legalMetadata = (title: string, description: string) => {
  const full = `${title} — ${BOOK_TITLE}`;
  return {
    title: full,
    description,
    openGraph: { title: full, description, images: ["/sites/cocinaconconchi/assets/og.jpg"], type: "website" as const },
    twitter: { card: "summary_large_image" as const },
  };
};
