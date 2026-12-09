"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

// One fixed backdrop behind the whole page that darkens as you scroll:
// cream at the top, through blush and caramel, to deep cocoa at the footer.
// Each layer fades in over the one before it as page progress passes its
// slot, so there's never a hard edge between sections.
const LAYERS = [
  "linear-gradient(180deg, #fbf7f1 0%, #f6eee3 100%)",
  "linear-gradient(180deg, #f7f0e6 0%, #f1ded3 100%)",
  "linear-gradient(180deg, #f2dfd4 0%, #e4c0ae 100%)",
  "linear-gradient(180deg, #e8c7b5 0%, #c9957a 100%)",
  "linear-gradient(180deg, #4a2b1d 0%, #1f120c 100%)",
];
// Page progress over which each layer after the first fades in. Not evenly
// spaced: the light-to-dark turn is quick and lands in the gap between
// "What we left out" and "Make it an occasion" (~0.72 of the page on both
// desktop and phone), so no section is ever read on a half-dark backdrop.
const FADES: Array<[number, number]> = [
  [0.0, 0.25],
  [0.25, 0.48],
  [0.48, 0.68],
  [0.68, 0.76],
];

// Text colour flips from cocoa to cream inside that same dark turn.
const INK_FROM = [58, 35, 24]; // cocoa #3a2318
const INK_TO = [250, 243, 234]; // cream #faf3ea
const INK_START = 0.705;
const INK_SPAN = 0.04;

export default function GradientBackdrop() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;
    const layers = gsap.utils.toArray<HTMLElement>(".grad-layer", root);
    const html = document.documentElement;

    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        layers.forEach((el, i) => {
          if (i === 0) return;
          const [from, to] = FADES[i - 1];
          el.style.opacity = String(gsap.utils.clamp(0, 1, (self.progress - from) / (to - from)));
        });
        const t = gsap.utils.clamp(0, 1, (self.progress - INK_START) / INK_SPAN);
        const s = t * t * (3 - 2 * t); // smoothstep
        const ink = INK_FROM.map((from, i) => Math.round(from + (INK_TO[i] - from) * s));
        html.style.setProperty("--ink", `rgb(${ink.join(" ")})`);
      },
    });

    return () => {
      st.kill();
      html.style.removeProperty("--ink");
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      {LAYERS.map((bg, i) => (
        <div
          key={bg}
          className="grad-layer absolute inset-0"
          style={{ backgroundImage: bg, opacity: i === 0 ? 1 : 0 }}
        />
      ))}
      {/* Fine dot grain over the whole backdrop. */}
      <div className="absolute inset-0 bg-[radial-gradient(#3a2318_1px,transparent_1px)] bg-size-[4px_4px] opacity-[0.05] mix-blend-multiply" />
    </div>
  );
}
