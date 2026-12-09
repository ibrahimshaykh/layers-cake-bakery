"use client";

import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { onAnchorClick } from "@/lib/scroll";
import LayersLogo from "./LayersLogo";

function BagIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden
    >
      <path d="M16 10a4 4 0 0 1-8 0" />
      <path d="M3.103 6.034h17.794" />
      <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />
    </svg>
  );
}

/**
 * Cream type with mix-blend-difference, so the bar reads against anything
 * it passes over (light backdrop, the cake, the dark footer) with no
 * background of its own. It slides away while you scroll down and comes
 * back the moment you scroll up.
 */
export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 6) return;
      setHidden(y > lastY && y > 120);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    onAnchorClick(e);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-2 px-5 py-4 mix-blend-difference transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] md:px-10 ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <a href="#top" onClick={go} aria-label="Layers, back to top" className="text-cream">
          <LayersLogo className="w-28 md:w-36" />
        </a>
        <div className="flex items-center gap-1">
          <nav className="hidden items-center gap-7 text-xs font-semibold tracking-[0.18em] text-cream uppercase lg:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={go} className="story-link">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#menu"
            onClick={go}
            aria-label="Order a cake"
            className="flex h-12 w-12 items-center justify-center rounded-full text-cream transition-transform duration-500 ease-out hover:-translate-y-0.5 lg:ml-4"
          >
            <BagIcon />
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex h-12 w-12 flex-col items-center justify-center gap-[7px] text-cream lg:hidden"
          >
            <span
              className={`block h-[2px] w-7 bg-current transition-transform duration-500 ${open ? "translate-y-[4.5px] rotate-45" : ""}`}
            />
            <span
              className={`block h-[2px] w-7 bg-current transition-transform duration-500 ${open ? "-translate-y-[4.5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </header>

      {/* Mobile menu: an espresso panel that drops down from the top. */}
      <div
        className={`fixed inset-x-0 top-0 z-40 overflow-hidden bg-espresso transition-[height] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] lg:hidden ${
          open ? "h-[100svh]" : "h-0"
        }`}
        data-lenis-prevent
      >
        <nav className="flex h-full flex-col justify-center gap-5 px-6">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={go}
              className="font-display text-4xl text-cream"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#menu"
            onClick={go}
            className="mt-6 inline-flex w-fit rounded-full bg-cream px-7 py-4 text-xs font-bold tracking-[0.22em] text-espresso uppercase"
          >
            Order now
          </a>
        </nav>
      </div>
    </>
  );
}
