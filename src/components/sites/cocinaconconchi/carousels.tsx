"use client";

/* eslint-disable @next/next/no-img-element -- source markup is reproduced 1:1; next/image would change it */
import { useState } from "react";
import { asset } from "@/lib/config";
import { columnGap, useScrollNav } from "@/hooks/use-scroll-nav";
import { ZoomLink } from "./lightbox";
import { realPages, recipePages, reviews } from "./content";

/** «Abre cualquier receta»: a whole recipe two pages at a time; the arrows turn a full view. */
export function RecipeSpread() {
  const n = recipePages.length;
  const [label, setLabel] = useState(`Páginas 1-2 de ${n}`);
  const { ref, canPrev, canNext, scrollStep } = useScrollNav<HTMLDivElement>((t) => {
    const first = t.children[0] as HTMLElement | undefined;
    if (!first) return;
    const i = Math.round(t.scrollLeft / (first.getBoundingClientRect().width + columnGap(t, 14)));
    setLabel(`Páginas ${Math.min(i + 1, n - 1)}-${Math.min(i + 2, n)} de ${n}`);
  });
  const turn = (dir: 1 | -1) => scrollStep(dir, (t) => t.clientWidth);

  return (
    <div data-rv="left">
      <p className="swh">Desliza →</p>
      <div className="spread car" ref={ref}>
        {recipePages.map((p) => (
          <ZoomLink key={p.file} href={asset(p.file)}>
            <img src={asset(p.file)} alt={`Página ${p.page} del recetario`} loading="lazy" width={1100} height={1556} />
          </ZoomLink>
        ))}
      </div>
      <div className="spn">
        <button type="button" data-d="-1" aria-label="Páginas anteriores" disabled={!canPrev} onClick={() => turn(-1)}>
          ‹
        </button>
        <span>{label}</span>
        <em className="sw">· desliza →</em>
        <button type="button" data-d="1" aria-label="Páginas siguientes" disabled={!canNext} onClick={() => turn(1)}>
          ›
        </button>
      </div>
      <p className="more">Toca una página para verla en grande.</p>
    </div>
  );
}

/** «Páginas reales del libro»: a phone turns one page, a computer a screenful. */
export function RealPagesCarousel() {
  const { ref, canPrev, canNext, scrollStep } = useScrollNav<HTMLDivElement>();
  const turn = (dir: 1 | -1) =>
    scrollStep(dir, (t) => {
      const f = (t.children[0] as HTMLElement).getBoundingClientRect().width + columnGap(t, 12);
      return window.innerWidth < 821 ? f : Math.max(f, Math.floor(t.clientWidth / f) * f);
    });

  return (
    <>
      <div className="lk" ref={ref} data-rv>
        {realPages.map((p) => (
          <figure key={p.file}>
            <ZoomLink href={asset(p.file)}>
              <img src={asset(p.file)} alt={p.caption} loading="lazy" width={700} height={990} />
            </ZoomLink>
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="spn lkn">
        <button type="button" data-d="-1" aria-label="Páginas anteriores" disabled={!canPrev} onClick={() => turn(-1)}>
          ‹
        </button>
        <em className="sw">Desliza para ver más páginas →</em>
        <button type="button" data-d="1" aria-label="Páginas siguientes" disabled={!canNext} onClick={() => turn(1)}>
          ›
        </button>
      </div>
    </>
  );
}

/** Reader reviews: one card per arrow press. */
export function ReviewsCarousel() {
  const { ref, canPrev, canNext, scrollStep } = useScrollNav<HTMLDivElement>();
  const turn = (dir: 1 | -1) =>
    scrollStep(dir, (t) => (t.querySelector("figure")?.getBoundingClientRect().width ?? 0) + 18);

  return (
    <div className="revs" data-rv>
      <div className="rv" tabIndex={0} role="region" aria-label="Opiniones de los lectores" ref={ref}>
        {reviews.map((r) => (
          <figure key={r.name + r.place}>
            <div className="st" aria-label="5 de 5 estrellas">
              ★★★★★
            </div>
            <blockquote>{r.quote}</blockquote>
            <figcaption>
              {r.name}
              <span>{r.place}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="rvn">
        <button type="button" data-d="-1" aria-label="Anterior" disabled={!canPrev} onClick={() => turn(-1)}>
          ‹
        </button>
        <em className="sw">Desliza para leer más →</em>
        <button type="button" data-d="1" aria-label="Siguiente" disabled={!canNext} onClick={() => turn(1)}>
          ›
        </button>
      </div>
    </div>
  );
}
