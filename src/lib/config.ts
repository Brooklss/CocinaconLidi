/**
 * Every external destination and swappable value of the cocinaconconchi.com clone lives here.
 * Change a value once and every button, link and meta tag follows.
 */

/** Company name shown in the footer, top bar, legal pages and structured data. */
export const BRAND = "Cocina con Lidi";

/** Payhip checkout for "El recetario de la abuela Conchi". Every buy button points here. */
export const CHECKOUT_URL = "https://payhip.com/buy?link=jJHRT";

/** Contact address shown in the FAQ, legal pages and footers. */
export const CONTACT_EMAIL = "info@cocinaconconchi.com";

/** Subject pre-filled by the FAQ "Have another question?" mail link. */
export const CONTACT_SUBJECT = "Question about the recipe book";

export const mailto = (subject?: string) =>
  `mailto:${CONTACT_EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

export const YOUTUBE_URL = "https://www.youtube.com/@CocinaconConchi";

/** Public origin of the deployed site: canonical URL, Open Graph URLs and JSON-LD. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.cocinaconconchi.com";

/** Host name of SITE_URL as written in the legal notice, e.g. www.example.com. */
export const SITE_HOST = new URL(SITE_URL).host;

/** Price shown on every button and in the structured data. */
export const PRICE = { old: "€40", now: "€18", amount: "18.00", currency: "EUR" } as const;

/**
 * The source site switches on its Christmas dressing (garland, bow, falling snow, "Christmas Special"
 * popup copy) until this instant, by adding `xmas` to <html> before first paint.
 */
export const XMAS_UNTIL = "2027-01-07T00:00:00+01:00";

/** Where the downloaded source assets live under /public. */
export const ASSET_BASE = "/sites/cocinaconconchi";
export const asset = (file: string) => `${ASSET_BASE}/assets/${file}`;
