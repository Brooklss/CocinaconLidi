import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/sites/cocinaconconchi/legal-shell";
import { asset } from "@/lib/config";
import "@/components/sites/cocinaconconchi/legal.css";

export const metadata: Metadata = {
  title: "This page doesn't exist — Grandma Conchi's Recipe Book",
  description: "This page doesn't exist",
  icons: { icon: { url: asset("favicon.svg"), type: "image/svg+xml" } },
};

/** The source's 404: the legal-page frame with a link back to the book. */
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="big">
        <LegalShell title="This page doesn’t exist">
          <p>
            This page doesn’t exist. <Link href="/">Back to the recipe book</Link>.
          </p>
        </LegalShell>
      </body>
    </html>
  );
}
