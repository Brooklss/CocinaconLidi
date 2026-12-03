// Downloads every asset the cocinaconconchi.com clone uses into public/sites/cocinaconconchi/.
// Usage: node scripts/download-cocinaconconchi-assets.mjs
// Source paths are kept (assets/…, v/…) so the mapping source URL → local path is 1:1.
import { mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const ORIGIN = "https://www.cocinaconconchi.com";
const DEST = path.join(process.cwd(), "public", "sites", "cocinaconconchi");

const fonts = [
  "AlfaSlabOne-Regular.woff2",
  "RobotoSlab-VF.woff2",
  "BarlowCondensed-SemiBold.woff2",
  "BarlowCondensed-Bold.woff2",
  "SourceSerif4.woff2",
  "SourceSerif4-Italic.woff2",
  "AtkinsonHyperlegible-Regular.woff2",
  "AtkinsonHyperlegible-Bold.woff2",
  "AtkinsonHyperlegible-Italic.woff2",
  "Caveat.woff2",
  // legal pages
  "Lora.woff2",
  "Lora-Italic.woff2",
  "PlayfairDisplay.woff2",
].map((f) => `/assets/fonts/${f}`);

const dishes = ["003", "004", "014", "023", "028", "030", "034", "043", "045", "055", "058", "062", "069", "070", "077", "095"].map(
  (n) => `/assets/plato-${n}-v.jpg`,
);

const files = [
  "/assets/favicon.svg",
  "/assets/apple-touch-icon.png",
  "/assets/og-0f87db69.jpg",
  "/assets/og.jpg",
  "/assets/cover-1.jpg",
  "/assets/portada.jpg",
  "/assets/page-047-eb6b9e6c.jpg",
  "/assets/poster-fcddfbaa.jpg",
  "/assets/cara-ebb9021c.jpg",
  "/assets/libro-p164-07accb72.jpg",
  "/assets/libro-p165-b5cba8f4.jpg",
  "/assets/libro-p166-1490cb81.jpg",
  "/assets/libro-p167-5bf1fc48.jpg",
  "/assets/mira-p003-4227a3e6.jpg",
  "/assets/mira-p005-e626cb45.jpg",
  "/assets/mira-p022-343cf86e.jpg",
  "/assets/mira-p023-c1b00837.jpg",
  "/assets/mira-p204-094f1a65.jpg",
  "/assets/mira-p205-6b08b4ac.jpg",
  "/assets/mira-p216-477af860.jpg",
  "/assets/mira-p217-d87840c7.jpg",
  "/assets/mira-p243-5afd92ba.jpg",
  "/assets/mira-p244-441ca00e.jpg",
  "/assets/mira-p345-8feca384.jpg",
  "/assets/regalo-1-6d2b37d6.jpg",
  "/assets/regalo-2-a22b9b9e.jpg",
  "/assets/regalo-3-73b70872.jpg",
  "/assets/xmas-balls-dbdd89ad.svg",
  "/assets/xmas-bow-e9cc008d.svg",
  "/assets/xmas-garland-9bbc4c67.svg",
  "/assets/xmas-lights-9f60deb4.svg",
  "/assets/xmas-snow_a-5c981eae.svg",
  "/assets/xmas-snow_b-b634454b.svg",
  "/assets/xmas-stars_fin-5bca9454.svg",
  "/assets/xmas-stars_foot-a5a3d6da.svg",
  "/v/mensaje-d2aa5322.mp4",
  ...dishes,
  ...fonts,
];

async function exists(p) {
  try {
    return (await stat(p)).size > 0;
  } catch {
    return false;
  }
}

let failed = 0;
for (const f of files) {
  const out = path.join(DEST, ...f.split("/").filter(Boolean));
  if (await exists(out)) continue;
  const res = await fetch(ORIGIN + f, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) {
    console.error(`FAIL ${res.status} ${f}`);
    failed++;
    continue;
  }
  await mkdir(path.dirname(out), { recursive: true });
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(out, buf);
  console.log(`${res.headers.get("content-type")}\t${buf.length}\t${f}`);
}
if (failed) process.exitCode = 1;
