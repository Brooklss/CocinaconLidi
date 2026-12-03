"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Prev/next state for a sideways scroller, as the source's carousel scripts do it:
 * re-evaluated 80 ms after scrolling settles, with a 10 px tolerance at both ends.
 */
export function useScrollNav<T extends HTMLElement>(onSettle?: (el: T) => void) {
  const ref = useRef<T>(null);
  const settleRef = useRef(onSettle);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    settleRef.current = onSettle;
  });

  useEffect(() => {
    const t = ref.current;
    if (!t) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const update = () => {
      setCanPrev(t.scrollLeft >= 10);
      setCanNext(t.scrollLeft + t.clientWidth < t.scrollWidth - 10);
      settleRef.current?.(t);
    };
    const onScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(update, 80);
    };
    t.addEventListener("scroll", onScroll);
    const raf = requestAnimationFrame(update);
    return () => {
      t.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, []);

  const scrollStep = useCallback((dir: 1 | -1, step: (el: T) => number) => {
    const t = ref.current;
    if (t) t.scrollBy({ left: dir * step(t), behavior: "smooth" });
  }, []);

  return { ref, canPrev, canNext, scrollStep };
}

export const columnGap = (el: Element, fallback: number) =>
  parseFloat(getComputedStyle(el).columnGap) || fallback;
