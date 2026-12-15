/**
 * Every external destination and swappable value of the cocinaconconchi.com clone lives here.
 * Change a value once and every button, link and meta tag follows.
 */

/** Company name shown in the footer, top bar, legal pages and structured data. */
export const BRAND = "Cocina con Lidi";

/** Gumroad product page for the recipe book (the live checkout). `wanted=true` opens it straight at the checkout step. */
export const GUMROAD_URL = "https://cocinaconlidi.gumroad.com/l/eijlqf?wanted=true";

/**
 * Which checkout the buy buttons open. Set NEXT_PUBLIC_CHECKOUT_PROVIDER=stripe (plus the Stripe keys in .env.example)
 * to send buyers through /api/checkout, which creates a Stripe Checkout Session. Anything else keeps Gumroad.
 */
export const CHECKOUT_PROVIDER: "gumroad" | "stripe" = process.env.NEXT_PUBLIC_CHECKOUT_PROVIDER === "stripe" ? "stripe" : "gumroad";
export const CHECKOUT_URL = CHECKOUT_PROVIDER === "stripe" ? "/api/checkout" : GUMROAD_URL;

/** Contact address shown in the FAQ, legal pages and footers. */
export const CONTACT_EMAIL = "info@cocinaconconchi.com";

/** Subject pre-filled by the FAQ "¿Tienes otra pregunta?" mail link. */
export const CONTACT_SUBJECT = "Consulta sobre el recetario";

export const mailto = (subject?: string) =>
  `mailto:${CONTACT_EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

export const YOUTUBE_URL = "https://www.youtube.com/@cocinaconlidi";

/** Public origin of the deployed site: canonical URL, Open Graph URLs and JSON-LD. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.cocinaconconchi.com";

/** Host name of SITE_URL as written in the legal notice, e.g. www.example.com. */
export const SITE_HOST = new URL(SITE_URL).host;

/** Price shown on every button and in the structured data. */
export const PRICE = { old: "40 €", now: "18 €", amount: "18.00", currency: "EUR" } as const;

/**
 * The source site switches on its Christmas dressing (garland, bow, falling snow, «Especial Navidad»
 * popup copy) until this instant, by adding `xmas` to <html> before first paint.
 */
export const XMAS_UNTIL = "2027-01-07T00:00:00+01:00";

/** Where the downloaded source assets live under /public. */
export const ASSET_BASE = "/sites/cocinaconconchi";
export const asset = (file: string) => `${ASSET_BASE}/assets/${file}`;

/** Book cover used in the hero, sticky bar, offer popup, preload and structured data. */
export const COVER_IMAGE = "portada-despensa.webp";
