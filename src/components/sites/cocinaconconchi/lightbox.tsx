"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

const LightboxContext = createContext<(src: string) => void>(() => {});

/** Full-screen page viewer opened by any `.zp` link; closes on Escape or a click outside the page. */
export function LightboxProvider({ children }: { children: ReactNode }) {
  const [src, setSrc] = useState<string | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const open = useCallback((s: string) => {
    setSrc(s);
    document.body.style.overflow = "hidden";
  }, []);
  const close = useCallback(() => {
    setSrc(null);
    document.body.style.overflow = "";
  }, []);

  useEffect(() => {
    if (src && boxRef.current) boxRef.current.scrollTop = 0;
  }, [src]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [close]);

  return (
    <LightboxContext.Provider value={open}>
      {children}
      <div
        ref={boxRef}
        className={src ? "lb on" : "lb"}
        id="lb"
        role="dialog"
        aria-label="Recipe book page"
        onClick={(e) => {
          if (e.target !== imgRef.current) close();
        }}
      >
        <button type="button">✕ Close</button>
        {"\n"}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={imgRef} src={src ?? undefined} alt="Recipe book page" />
        <p className="lbh">To see it even bigger, spread two fingers on the page.</p>
      </div>
    </LightboxContext.Provider>
  );
}

/** A book page thumbnail that opens big in the lightbox (falls back to the image URL without JS). */
export function ZoomLink({ href, children }: { href: string; children: ReactNode }) {
  const open = useContext(LightboxContext);
  return (
    <a
      className="zp"
      href={href}
      onClick={(e) => {
        e.preventDefault();
        open(href);
      }}
    >
      {children}
    </a>
  );
}
