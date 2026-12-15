# cocinaconconchi.com — page brief

Source: https://www.cocinaconconchi.com/ (inspected 2026-12-03). Static, hand-written HTML: one inline
`<style>` per page plus small vanilla scripts; no framework, no external CSS/JS except Cloudflare Web Analytics.

**Language:** the site uses the source's exact Spanish copy (an English translation was tried on 2026-12-04 and
reverted on 2026-12-08). Verified identical to the live site apart from the brand ("Cocina con Lidi") and the cover.

**Cover and title:** the book is now "De la despensa a la mesa" (`BOOK_TITLE` in `content.tsx`, used for every
title mention). The cover is `portada-despensa.webp`, set once as `COVER_IMAGE` in
`src/lib/config.ts` and used by the hero, sticky buy bar, offer popup, preload and JSON-LD. The source's
`portada.jpg` / `cover-1.jpg` and the OG images are still in `public/` but no longer used on the page (OG still is).

**Checkout:** Gumroad by default (`GUMROAD_URL`; the source's Payhip link was removed). A Stripe scaffold is in place (`/api/checkout`, `/api/stripe/webhook`, `/gracias`,
`src/lib/stripe.ts`, `.env.example`); set `NEXT_PUBLIC_CHECKOUT_PROVIDER=stripe` plus the Stripe keys to switch.

**Motion and mobile polish (2026-12-08):** `fx.css` + `scroll-fx.tsx` add scroll reveals (`data-rv` markers), a
reading-progress bar, count-up numbers, a hero entrance and cover tilt, hover/press states, an exclusive FAQ that
slides open, and small-screen fixes (320px hero, legal top bar and footer). All motion is off under
`prefers-reduced-motion`, and content stays visible if the script never runs (`fx-boot.ts`).

## Route map

| Source | Local route | Files |
|---|---|---|
| `/` | `src/app/(home)/page.tsx` | `(home)/layout.tsx`, `components/sites/cocinaconconchi/home-page.tsx` + client parts, `home.css` |
| `/legal` | `src/app/(legal)/legal/page.tsx` | `(legal)/layout.tsx`, `legal-shell.tsx`, `legal.css` |
| `/privacy` | `src/app/(legal)/privacy/page.tsx` | same |
| `/refund` | `src/app/(legal)/refund/page.tsx` | same |
| `/terms` | `src/app/(legal)/terms/page.tsx` | same |
| any unknown URL (404) | `src/app/global-not-found.tsx` | `legal-shell.tsx`, `legal.css` |

Not cloned: `/caldo` and `/sopa` (in the sitemap, linked from nowhere on the home or footer); `/d/`, `/api/`,
`/thanks` (disallowed in robots.txt, purchase flow).

Home and legal pages are separate **root layouts** because the source gives the same font-family names different
files (`Book` = Atkinson Hyperlegible on home, Lora on legal; `Play` = Source Serif 4 vs Playfair Display) and
the two stylesheets share selectors (`.hero`, `footer`, `.btn`, `details`…). Moving between them is a full page load,
as on the source.

## Styling

`home.css` and `legal.css` are the source CSS verbatim (legal = inline style → `/style.css` → inline overrides, in
cascade order); only `/assets/…` URLs were rewritten to `/sites/cocinaconconchi/assets/…`. Tailwind's preflight is
deliberately not loaded on these routes: the source relies on browser-default margins.

Tokens: paper `#F8F1E5`, ink `#3B2A1E`, accent `#B8532A`, deep navy `#16294A`, soft `#F0E9DD`, card `#FDFBF7`.
Breakpoints: 380, 480, 560, 640, 760, 820/821 (main), 900 (legal).

## Section order (home)

hero.book → strip (dish marquee) → #mensaje (video + CTA) → #por-dentro (recipe spread carousel + 6-step list) →
numbers → #las-recetas (9 chapters + pay card) → #paginas (real pages carousel) → #los-regalos (3 gifts) →
#opiniones (reviews carousel) → how + how-note → #preguntas (7 FAQ `<details>`) → #comprar (final CTA) → footer →
floating buy bar → offer popup → lightbox.

## Interactions (trigger → result)

- **Time (date)**: before `2027-01-07T00:00+01:00` an inline head script adds `html.xmas` → garland over hero, bow
  + ribbon on cover, ornaments + drifting stars on final CTA/footer, popup with fairy lights, falling snow and
  «Especial Navidad» copy. Date lives in `config.ts` (`XMAS_UNTIL`).
- **Time**: dish strip scrolls −50 % in 80 s (64 s ≤820 px), pauses on hover; gift covers "breathe" (7 s);
  «¡Haz clic aquí!» arrow nudges (1.6 s). All disabled under `prefers-reduced-motion`.
- **Time / scroll**: offer popup — computer after 6 s; phone (≤820 px) when 50 % of the page is scrolled. Once per
  tab (`sessionStorage.popVisto`). Closes with ×, «No, gracias», backdrop click, Escape, or the CTA.
- **Scroll (IntersectionObserver)**: floating buy bar appears once the hero button leaves the top; hidden whenever
  any other buy button is on screen.
- **Click**: recipe spread arrows turn one full view, label «Páginas a-b de 4»; real-pages arrows turn one page on a
  phone (<821 px) or a screenful on a computer; review arrows turn one card (+18 px gap). Arrows disable at the ends
  (10 px tolerance, re-evaluated 80 ms after scrolling). Arrows are hidden ≤820 px (swipe instead).
- **Click**: any `.zp` page opens the lightbox (body scroll locked; Escape / click outside the page closes).
- **Click**: video play button → native controls + play; button returns when the video ends.
- **Click**: FAQ is native `<details>` (+ / − marker).
- **Hover**: buttons `filter:brightness(1.07)`; carousel arrows fill orange (only with a real mouse);
  footer links underline brightens; YouTube icon turns white; marquee pauses.

## Assets

Downloaded by `scripts/download-cocinaconconchi-assets.mjs` into `public/sites/cocinaconconchi/`, keeping source
paths (`/assets/x.jpg` → `/sites/cocinaconconchi/assets/x.jpg`, `/v/mensaje-d2aa5322.mp4` →
`/sites/cocinaconconchi/v/…`). 66 files: 13 woff2 fonts, 8 xmas SVGs, favicon SVG + apple-touch PNG, 2 OG images,
covers, 16 dish photos, 4 + 11 book pages, 3 gift covers, video + poster. All verified by content type.

## Not reproduced

- Cloudflare Web Analytics beacon (third-party tracking).
- Source CSS for elements the page no longer renders (launch bar, countdown, `.over` state) is kept but inert.
