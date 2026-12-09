"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { setLenis } from "@/lib/scroll";

/**
 * Smooth, inertial wheel scrolling: the other half of the smooth-cake fix.
 *
 * A mouse wheel moves the page in ~100px jumps. Without smoothing, each
 * notch moves the hero's scroll progress by a step, so the cake jumps
 * several frames per notch however fast the frames draw. Lenis turns those
 * notches into one continuous glide, so the frame index walks through
 * every frame in between.
 *
 * Driven from GSAP's ticker rather than its own rAF, so Lenis and
 * ScrollTrigger update in the same tick and never disagree about where the
 * page is. lagSmoothing(0) stops GSAP from "catching up" after a slow
 * frame, which would make the scroll lurch. Settings are the reference
 * site's: 1.15s with an ease-out-cubic curve.
 */
export default function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      // Glide to in-page "#section" links instead of jumping.
      anchors: true,
    });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
