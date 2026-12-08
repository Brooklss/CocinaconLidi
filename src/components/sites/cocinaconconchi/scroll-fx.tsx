"use client";

import { useEffect, useRef, type ReactNode } from "react";

const STAGGER_MS = 90;
const MAX_STAGGER = 6;

/**
 * Reveals every [data-rv] element as it scrolls into view (fade + slide, see fx.css). Elements that enter together
 * are staggered top to bottom. Each element animates once; afterwards its own hover transitions take over again.
 */
export function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-fx-ready", "");
    if (!root.classList.contains("fx")) return;

    const timers: number[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
          .forEach((e, i) => {
            const el = e.target as HTMLElement;
            const delay = Math.min(i, MAX_STAGGER) * STAGGER_MS;
            io.unobserve(el);
            el.style.setProperty("--rv-d", `${delay}ms`);
            el.classList.add("rv-in");
            timers.push(
              window.setTimeout(() => {
                el.removeAttribute("data-rv");
                el.classList.remove("rv-in");
                el.style.removeProperty("--rv-d");
              }, delay + 1000),
            );
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-rv]").forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);
  return null;
}

/** Thin bar along the top of the window that fills as the page is read. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div className="fx-progress" ref={ref} aria-hidden="true" />;
}

/**
 * A number that counts up from 0 the first time it scrolls into view. The final value is what the server renders,
 * so it reads correctly without script or with reduced motion.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    const target = Number.parseInt(value, 10);
    if (!el || !Number.isFinite(target) || !document.documentElement.classList.contains("fx")) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen: leave it
    el.textContent = "0";
    let frame = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1400;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);
  return <b ref={ref}>{value}</b>;
}

/** Gentle 3D tilt of the hero book that follows the mouse (desktop pointers only). */
export function CoverTilt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const area = el?.closest(".cover");
    if (!el || !area || !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;
    const move = (ev: Event) => {
      const { clientX, clientY } = ev as PointerEvent;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = area.getBoundingClientRect();
        const x = (clientX - r.left) / r.width - 0.5;
        const y = (clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(1200px) rotateY(${(x * 8).toFixed(2)}deg) rotateX(${(-y * 6).toFixed(2)}deg)`;
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      el.style.transform = "";
    };
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    return () => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="stack fx-tilt" ref={ref}>
      {children}
    </div>
  );
}
