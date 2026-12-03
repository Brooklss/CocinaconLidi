import type { ReactNode } from "react";
import Link from "next/link";
import { CONTACT_EMAIL, mailto } from "@/lib/config";
import { BOOK_TITLE } from "./content";

/** Contact address as a mail link, used inside legal copy. */
export function Mail() {
  return <a href={mailto()}>{CONTACT_EMAIL}</a>;
}

/**
 * Shared frame of /legal, /privacy, /refund, /terms and the 404: sticky top bar, the document, the dark footer.
 * The top-bar anchors (#inside, #about, #faq, #buy) are kept exactly as the source has them.
 */
export function LegalShell({ title, children, aiNote = false }: { title: string; children: ReactNode; aiNote?: boolean }) {
  return (
    <>
      <nav className="top">
        <div className="wrap">
          <Link className="brand" href="/">
            Cocina con Conchi · The recipe book
          </Link>
          <div className="links">
            <Link href="/#inside">What’s included</Link>
            <Link href="/#about">About Conchi</Link>
            <Link href="/#faq">Questions</Link>
          </div>
          <Link className="btn" href="/#buy">
            Get the recipe book
          </Link>
        </div>
      </nav>
      <main className="doc">
        <div className="narrow">
          <div className="kicker">{BOOK_TITLE}</div>
          <h1>{title}</h1>
          {children}
          <p className="fine" style={{ marginTop: 40 }}>
            Last updated: November 2026.
          </p>
        </div>
      </main>
      <footer>
        <div className="wrap">
          <div className="fl">
            <Link href="/terms">Terms of sale</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/refund">Refunds</Link>
            <a href={mailto()}>Contact</a>
          </div>
          <p>
            © 2026 {BOOK_TITLE}. Seller: Payhip (merchant of record). Questions? <Mail />
          </p>
          <p className="fine" style={{ color: "#a99b88" }}>
            For general information only. The food safety information follows the official recommendations in force when the book was written. Payment is handled by Payhip: we never see your card details.
          </p>
          {aiNote && (
            <p className="fine" style={{ color: "#a99b88" }}>
              Concepción Blázquez Nieto (“Conchi”) is a character created with artificial intelligence, as are her image and voice. The photographs of the dishes are also AI-generated. The recipes come from traditional Spanish cooking and were reviewed before publication.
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
