import type { Metadata, Viewport } from "next";
import { COVER_IMAGE, SITE_URL, XMAS_UNTIL, asset } from "@/lib/config";
import "@/components/sites/cocinaconconchi/home.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: { url: asset("favicon.svg"), type: "image/svg+xml" }, apple: asset("apple-touch-icon.png") },
};

export const viewport: Viewport = { themeColor: "#16294A" };

/** Root layout of the landing page (its own stylesheet and fonts; the legal pages have theirs). */
export default function HomeLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preload" as="image" href={asset(COVER_IMAGE)} />
        {/* Same as the source: Christmas dressing until XMAS_UNTIL, applied before first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(Date.now()<Date.parse(${JSON.stringify(XMAS_UNTIL)}))document.documentElement.classList.add('xmas')`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
