"use client";

import { useEffect, useState } from "react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { brand } from "@/content/site";
import { loadFrames } from "@/lib/frames";
import { getLenis } from "@/lib/scroll";

// How long the wordmark plays at minimum. The shine takes 2.4s to cross.
const MIN_SHOW_MS = 2250;
// Never hold the page longer than this, even on a slow connection: the
// hero still waits for its frames on its own, this only lifts the curtain.
const MAX_SHOW_MS = 9000;
// Length of the exit transition; matches duration-800 below.
const EXIT_MS = 800;

/**
 * The opening curtain: an espresso screen with the wordmark, a light band
 * sweeping across it, and a hairline drawing in underneath. It lifts once
 * the cake's frames are decoded (and the wordmark has had its moment), so
 * the hero is fully ready the instant it's revealed.
 */
export default function Loader({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    // Hold the page at the top while the curtain is down.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    getLenis()?.stop();

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minDelay = new Promise((r) => setTimeout(r, reduced ? 300 : MIN_SHOW_MS));
    const maxDelay = new Promise((r) => setTimeout(r, MAX_SHOW_MS));

    let cancelled = false;
    let exitTimer = 0;
    Promise.race([Promise.all([minDelay, loadFrames()]), maxDelay]).then(() => {
      if (cancelled) return;
      setLeaving(true);
      root.style.overflow = prevOverflow;
      getLenis()?.start();
      // Bringing the scrollbar back narrows the page by its width. The
      // hero's pin was measured without it, so remeasure, or the pinned
      // section stays too wide and the page scrolls sideways.
      ScrollTrigger.refresh();
      exitTimer = window.setTimeout(onDone, EXIT_MS);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(exitTimer);
      root.style.overflow = prevOverflow;
      getLenis()?.start();
    };
  }, [onDone]);

  return (
    <div
      role="status"
      aria-label={`${brand.fullName} is loading`}
      aria-hidden={leaving}
      className={`fixed inset-0 z-100 flex items-center justify-center overflow-hidden bg-espresso transition-[opacity,translate] duration-800 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        leaving ? "pointer-events-none translate-y-[-6%] opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center px-6">
        <span
          className={`bg-clip-text font-serif text-[13vw] leading-none font-light text-transparent uppercase transition-[letter-spacing,opacity] duration-1000 ease-out md:text-[6.4vw] ${
            leaving ? "tracking-[0.32em] opacity-0" : "tracking-[0.22em] opacity-100"
          }`}
          style={{
            // A soft cream face with a bright band and a caramel glint that
            // travels right to left across the letters.
            backgroundImage:
              "linear-gradient(100deg, rgb(250 243 234 / 0.42) 0%, rgb(250 243 234 / 0.42) 34%, #ffffff 47%, #dcae78 53%, rgb(250 243 234 / 0.42) 66%, rgb(250 243 234 / 0.42) 100%)",
            backgroundSize: "260% 100%",
            animation: "shine-sweep 2.4s cubic-bezier(0.44, 0, 0.24, 1) forwards",
            // Optical centring: tracking adds space after the last letter too.
            marginRight: "-0.22em",
          }}
        >
          {brand.name}
        </span>
        <span
          className="mt-6 h-px w-40 origin-left bg-cream/25 md:w-56"
          style={{ animation: "loader-rule 2.5s cubic-bezier(0.65, 0, 0.35, 1) forwards" }}
        />
        <span
          className={`mt-6 text-[9px] tracking-[0.55em] text-cream/45 uppercase transition-opacity duration-500 md:text-[10px] ${
            leaving ? "opacity-0" : "opacity-100"
          }`}
        >
          {brand.loaderLine}
        </span>
      </div>
    </div>
  );
}
