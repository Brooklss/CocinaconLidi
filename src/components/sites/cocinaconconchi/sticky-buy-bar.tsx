"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { COVER_IMAGE, asset } from "@/lib/config";
import { BuyButton } from "./buy-button";
import { BOOK_TITLE } from "./content";

/**
 * The floating buy bar: appears once the hero button has scrolled off the top, and hides again
 * whenever any other buy button on the page is on screen (so there are never two at once).
 */
export function StickyBuyBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const [off, setOff] = useState(true);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    if (!("IntersectionObserver" in window)) {
      requestAnimationFrame(() => setOff(false));
      return;
    }
    const hero = document.querySelector(".hero .pbtn,.hero .btn");
    let past = !hero;
    const onScreen = new Set<Element>();
    const sync = () => setOff(!past || onScreen.size > 0);
    const others = Array.from(document.querySelectorAll(".pbtn,.btn")).filter(
      (x) => !bar.contains(x) && x !== hero && !x.closest(".pop"),
    );
    const heroIo = new IntersectionObserver((e) => {
      past = !e[0].isIntersecting && e[0].boundingClientRect.top < 0;
      sync();
    });
    if (hero) heroIo.observe(hero);
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
      sync();
    });
    others.forEach((x) => io.observe(x));
    return () => {
      heroIo.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={barRef} className={off ? "mbar bb off" : "mbar bb"} role="region" aria-label="Comprar el recetario">
        <img className="bb-cover" src={asset(COVER_IMAGE)} alt="" width={38} height={52} loading="lazy" decoding="async" />
        <div className="bb-text">
          <b>
            <span className="lg">{BOOK_TITLE}</span>
            <span className="sm">El recetario</span>
          </b>
          <small>100 recetas + 3 regalos</small>
        </div>
        <BuyButton label="Lo quiero" />
      </div>
      <noscript dangerouslySetInnerHTML={{ __html: "<style>.mbar.bb.off{transform:none;visibility:visible}</style>" }} />
    </>
  );
}
