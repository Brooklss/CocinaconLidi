"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useState } from "react";
import { CHECKOUT_URL, PRICE, asset } from "@/lib/config";

const SEEN_KEY = "popVisto";

/**
 * Launch-price popup. Computer: after 6 s. Phone (≤820 px): once half the page has been scrolled.
 * Shown once per tab (sessionStorage); closes with ×, "No, thanks", a backdrop click, Escape or the CTA.
 * The `xo` / `xn` spans swap to the Christmas copy while <html> has the `xmas` class.
 */
export function OfferPopup() {
  const [on, setOn] = useState(false);

  const close = useCallback(() => {
    setOn(false);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {}
    const show = () => {
      if (!document.body.classList.contains("over")) setOn(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);

    let cleanupTrigger: () => void;
    if (window.matchMedia("(max-width: 820px)").matches) {
      const onScroll = () => {
        const h = document.documentElement;
        if ((window.scrollY + window.innerHeight) / h.scrollHeight >= 0.5) {
          window.removeEventListener("scroll", onScroll);
          show();
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanupTrigger = () => window.removeEventListener("scroll", onScroll);
    } else {
      const t = setTimeout(show, 6000);
      cleanupTrigger = () => clearTimeout(t);
    }
    return () => {
      cleanupTrigger();
      document.removeEventListener("keydown", onKey);
    };
  }, [close]);

  return (
    <div
      className={on ? "pop on" : "pop"}
      id="pop"
      role="dialog"
      aria-modal="true"
      aria-label="Launch price"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="bx">
        <button type="button" className="x" aria-label="Close" onClick={close}>
          ×
        </button>
        <div className="k">
          <span className="xo">Launch offer</span>
          <span className="xn">Christmas Special</span>
        </div>
        <h2>
          <span className="xo">Claim your launch price</span>
          <span className="xn">This year, give the recipes of a lifetime</span>
        </h2>
        <span className="rpop">
          <img src={asset("cover-1.jpg")} alt="" />
          <i></i>
          <b></b>
        </span>
        <p className="pp">
          <b>{PRICE.now}</b> instead of {PRICE.old}
        </p>
        <div style={{ height: 14 }}></div>
        <a className="btn" href={CHECKOUT_URL} onClick={close}>
          Claim my offer
        </a>
        <button type="button" className="no" onClick={close}>
          No, thanks
        </button>
      </div>
    </div>
  );
}
