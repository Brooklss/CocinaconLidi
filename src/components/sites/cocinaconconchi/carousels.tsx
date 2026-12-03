"use client";

/* eslint-disable @next/next/no-img-element -- source markup is reproduced 1:1; next/image would change it */
import { useState } from "react";
import { asset } from "@/lib/config";
import { columnGap, useScrollNav } from "@/hooks/use-scroll-nav";
import { ZoomLink } from "./lightbox";
import { realPages, recipePages, reviews } from "./content";

/** "Open any recipe": a whole recipe two pages at a time; the arrows turn a full view. */
export function RecipeSpread() {
  const n = recipePages.length;
  const [label, setLabel] = useState(`Pages 1-2 of ${n}`);
  const { ref, canPrev, canNext, scrollStep } = useScrollNav<HTMLDivElement>((t) => {
    const first = t.children[0] as HTMLElement | undefined;
    if (!first) return;
    const i = Math.round(t.scrollLeft / (first.getBoundingClientRect().width + columnGap(t, 14)));
    setLabel(`Pages ${Math.min(i + 1, n - 1)}-${Math.min(i + 2, n)} of ${n}`);
  });
  const turn = (dir: 1 | -1) => scrollStep(dir, (t) => t.clientWidth);

  return (
    <div>
      <p className="swh">Swipe →</p>
      <div className="spread car" ref={ref}>
        {recipePages.map((p) => (
          <ZoomLink key={p.file} href={asset(p.file)}>
            <img src={asset(p.file)} alt={`Page ${p.page} of the recipe book`} loading="lazy" width={1100} height={1556} />
          </ZoomLink>
        ))}
      </div>
      <div className="spn">
        <button type="button" data-d="-1" aria-label="Previous pages" disabled={!canPrev} onClick={() => turn(-1)}>
          ‹
        </button>
        <span>{label}</span>
        <em className="sw">· swipe →</em>
        <button type="button" data-d="1" aria-label="Next pages" disabled={!canNext} onClick={() => turn(1)}>
          ›
        </button>
      </div>
      <p className="more">Tap a page to see it full size.</p>
    </div>
  );
}

/** "Real pages from the book": a phone turns one page, a computer a screenful. */
export function RealPagesCarousel() {
  const { ref, canPrev, canNext, scrollStep } = useScrollNav<HTMLDivElement>();
  const turn = (dir: 1 | -1) =>
    scrollStep(dir, (t) => {
      const f = (t.children[0] as HTMLElement).getBoundingClientRect().width + columnGap(t, 12);
      return window.innerWidth < 821 ? f : Math.max(f, Math.floor(t.clientWidth / f) * f);
    });

  return (
    <>
      <div className="lk" ref={ref}>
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
        <button type="button" data-d="-1" aria-label="Previous pages" disabled={!canPrev} onClick={() => turn(-1)}>
          ‹
        </button>
        <em className="sw">Swipe to see more pages →</em>
        <button type="button" data-d="1" aria-label="Next pages" disabled={!canNext} onClick={() => turn(1)}>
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
    <div className="revs">
      <div className="rv" tabIndex={0} role="region" aria-label="Reader reviews" ref={ref}>
        {reviews.map((r) => (
          <figure key={r.name + r.place}>
            <div className="st" aria-label="5 out of 5 stars">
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
        <button type="button" data-d="-1" aria-label="Previous" disabled={!canPrev} onClick={() => turn(-1)}>
          ‹
        </button>
        <em className="sw">Swipe to read more →</em>
        <button type="button" data-d="1" aria-label="Next" disabled={!canNext} onClick={() => turn(1)}>
          ›
        </button>
      </div>
    </div>
  );
}
