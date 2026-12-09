"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { hero } from "@/content/site";
import { isSmallScreen, loadFrames, type FrameSource } from "@/lib/frames";
import { onAnchorClick } from "@/lib/scroll";

// Scroll distance the sequence plays across, as a % of the viewport.
const PIN_DESKTOP = 320;
const PIN_MOBILE = 180;
// Easing between the scroll position and the animation, in seconds. Lenis
// already smooths the scroll itself; this second, shorter smoothing is what
// lets the frame index glide through every frame on a hard flick instead of
// skipping straight to where the scroll landed. 0.7 is the reference's value.
const SCRUB = 0.7;

// The cake is drawn "contain"-fit and scaled down so it floats with room
// around it, anchored to the bottom of the viewport: past the midpoint the
// camera's push-in crops the cake's base, and anchoring there means that
// crop simply runs off screen instead of reading as a half-drawn cake.
const FIT_SCALE = 0.88;
// Portrait screens size by width instead, or the subject (which only fills
// the middle of a 16:9 frame) would shrink to a speck.
const PORTRAIT_WIDTH_FACTOR = 2;
const PORTRAIT_MAX_HEIGHT = 0.62;
// How far below the viewport's bottom edge the frame is anchored, as a
// fraction of the drawn frame height.
const BOTTOM_OVERSHOOT = 0.04;
// Ceiling on the canvas backing store width, in device pixels. The frames
// only carry ~1150px (desktop) / 960px (phone) of detail, so a canvas much
// wider than that costs fill time and buys nothing.
const MAX_CANVAS_WIDTH_DESKTOP = 1800;
const MAX_CANVAS_WIDTH_MOBILE = 1100;
const FRAME_ASPECT = 9 / 16;

type Layout = { dx: number; dy: number; w: number; h: number };

function computeLayout(cssW: number, cssH: number): Layout {
  let w: number;
  if (cssH > cssW) {
    w = cssW * PORTRAIT_WIDTH_FACTOR;
    const maxH = cssH * PORTRAIT_MAX_HEIGHT;
    if (w * FRAME_ASPECT > maxH) w = maxH / FRAME_ASPECT;
  } else {
    w = Math.min(cssW, cssH / FRAME_ASPECT) * FIT_SCALE;
  }
  const h = w * FRAME_ASPECT;
  return { dx: (cssW - w) / 2, dy: cssH - h + h * BOTTOM_OVERSHOOT, w, h };
}

export default function ScrollCakeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // Stop ScrollTrigger recomputing the pin on the resize events phones
    // fire mid-scroll as the URL bar shows and hides.
    ScrollTrigger.config({ ignoreMobileResize: true });

    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const small = isSmallScreen();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frames: FrameSource[] = [];
    let layout: Layout | null = null;
    let drawn = -1;
    // Sequence progress, 0..1, tweened by the scrubbed timeline below.
    const state = { p: 0 };

    // Size the backing store once per resize, never per frame: assigning
    // canvas.width clears and reallocates it.
    const resize = () => {
      const cssW = canvas.clientWidth;
      const cssH = canvas.clientHeight;
      if (!cssW || !cssH) return;
      const maxW = small ? MAX_CANVAS_WIDTH_MOBILE : MAX_CANVAS_WIDTH_DESKTOP;
      const dpr = Math.min(window.devicePixelRatio || 1, 2, maxW / cssW);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      layout = computeLayout(cssW, cssH);
      drawn = -1;
    };

    // One clear and one drawImage, and only when the frame actually
    // changes: the scrub ticks far more often than the frame advances.
    const draw = () => {
      if (!frames.length || !layout) return;
      const i = Math.min(frames.length - 1, Math.max(0, Math.round(state.p * (frames.length - 1))));
      if (i === drawn) return;
      drawn = i;
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      ctx.drawImage(frames[i], layout.dx, layout.dy, layout.w, layout.h);
      // Read by scripts/harness.mjs to measure how smoothly the scroll
      // walks through the sequence.
      canvas.dataset.frame = String(i);
      canvas.dataset.frames = String(frames.length);
    };

    resize();

    // Build the pin and timeline straight away, so the page has its full
    // height from the start. Drawing just waits for frames to arrive.
    const gctx = gsap.context(() => {
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: `+=${small ? PIN_MOBILE : PIN_DESKTOP}%`,
            pin: true,
            scrub: reduced ? true : SCRUB,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
        .to(state, { p: 1, duration: 1, onUpdate: draw }, 0)
        // Headline parts slide apart off the cake as it starts to move.
        .to(".hero-title-a", { yPercent: -120, opacity: 0, duration: 0.22 }, 0.04)
        .to(".hero-title-b", { yPercent: 120, opacity: 0, duration: 0.22 }, 0.04)
        .to(".hero-eyebrow", { opacity: 0, y: -20, duration: 0.14 }, 0)
        .to(".hero-cue", { opacity: 0, duration: 0.1 }, 0)
        // Act two: one line over the cake while the slice lifts out.
        .fromTo(
          ".hero-act2",
          { opacity: 0, y: 40, filter: "blur(10px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.16 },
          0.3
        )
        .to(".hero-act2", { opacity: 0, y: -40, filter: "blur(8px)", duration: 0.14 }, 0.58)
        // Act three: copy and the call to action rise from the bottom.
        .fromTo(".hero-act3", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" }, 0.76)
        .fromTo(".hero-scrim", { opacity: 0.1 }, { opacity: 0.75, duration: 1 }, 0);
    }, section);

    let cancelled = false;
    loadFrames().then((loaded) => {
      if (cancelled || !loaded.length) return;
      frames = loaded;
      draw();
      setReady(true);
    });

    let resizeRaf = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resize();
        draw();
      });
    };
    window.addEventListener("resize", onResize);

    // Cursor parallax: the cake tilts toward the pointer, so it feels
    // dimensional before you scroll at all. Mouse-like pointers only.
    let onPointer: ((e: PointerEvent) => void) | null = null;
    const tilt = tiltRef.current;
    if (tilt && !reduced && window.matchMedia("(pointer: fine)").matches) {
      const rx = gsap.quickTo(tilt, "rotationX", { duration: 0.8, ease: "power3.out" });
      const ry = gsap.quickTo(tilt, "rotationY", { duration: 0.8, ease: "power3.out" });
      const xp = gsap.quickTo(tilt, "xPercent", { duration: 0.9, ease: "power3.out" });
      const yp = gsap.quickTo(tilt, "yPercent", { duration: 0.9, ease: "power3.out" });
      onPointer = (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        ry(nx * 6);
        rx(-ny * 6);
        xp(nx * -1.6);
        yp(ny * -1.6);
      };
      window.addEventListener("pointermove", onPointer, { passive: true });
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(resizeRaf);
      window.removeEventListener("resize", onResize);
      if (onPointer) window.removeEventListener("pointermove", onPointer);
      gctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Layers hero"
      className="relative h-svh w-full overflow-hidden bg-[radial-gradient(130%_100%_at_50%_8%,#fdf9f3_0%,#f7efe5_50%,#efdfd2_100%)]"
      style={{ perspective: "1400px" }}
    >
      {/* The cake, above the headline: the overlap is what reads as depth. */}
      <div
        ref={tiltRef}
        className="pointer-events-none absolute inset-0 z-20 will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="A six-layer chocolate cake, cut, with a slice lifting out"
          className={`h-full w-full drop-shadow-[0_34px_54px_rgb(58_35_24/0.24)] transition-opacity duration-700 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      {/* Vignette that deepens as the sequence plays. */}
      <div className="hero-scrim pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(115%_85%_at_50%_45%,transparent_38%,rgb(214_178_158/0.42)_100%)] opacity-10" />

      {/* No z-index here, so each row can sit at its own depth: the headline
          behind the cake, the eyebrow and cue row in front of its shadow. */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-start gap-14 px-5 py-24 md:justify-between md:gap-0 md:px-10 md:py-28">
        <div className="relative z-30 mx-auto w-full max-w-6xl">
          <p className="hero-eyebrow text-[10px] font-semibold tracking-[0.5em] text-ink/55 uppercase md:text-xs">
            {hero.eyebrow}
          </p>
          {/* On phones the cake fills the lower half, so the supporting line
              moves up here, into the empty space under the eyebrow. */}
          <p className="hero-cue mt-5 max-w-68 text-sm leading-relaxed text-ink/65 md:hidden">{hero.cue}</p>
        </div>
        <div className="mx-auto w-full max-w-6xl">
          <h1 className="relative z-10 flex flex-col font-display text-ink">
            <span className="hero-title-a block self-start text-[17vw] leading-[0.78] md:text-[10vw]">
              {hero.titleA}
            </span>
            <span className="hero-title-b block self-end text-[17vw] leading-[0.78] md:text-[10vw]">
              {hero.titleB}
            </span>
          </h1>
        </div>
        <div className="relative z-30 mx-auto hidden w-full max-w-6xl items-end justify-between gap-6 md:flex">
          <p className="hero-cue max-w-[16rem] text-xs leading-relaxed text-ink/60 md:max-w-xs md:text-sm">
            {hero.cue}
          </p>
          <span className="hero-cue text-[10px] tracking-[0.4em] text-ink/45 uppercase">Scroll</span>
        </div>
      </div>

      <div className="hero-act2 pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-6 opacity-0">
        <p className="max-w-3xl text-center font-display text-[9vw] leading-[0.9] text-ink [text-shadow:0_4px_30px_rgb(250_243_234/0.85)] md:text-[4.6vw]">
          {hero.act2} <span className="text-caramel">{hero.act2Accent}</span>
        </p>
      </div>

      <div className="hero-act3 absolute inset-x-0 bottom-0 z-40 bg-[linear-gradient(to_top,rgb(240_224_212/0.96),transparent)] px-5 pt-24 pb-16 opacity-0 md:px-10 md:pb-20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-base leading-relaxed text-ink/75 md:text-lg">{hero.act3}</p>
          <a
            href={hero.ctaHref}
            onClick={onAnchorClick}
            className="group inline-flex min-h-12 items-center gap-3 self-start rounded-full bg-espresso px-8 py-4 text-xs font-bold tracking-[0.22em] text-cream uppercase transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_rgb(36_21_14/0.7)] md:self-auto"
          >
            {hero.ctaLabel}
            <span className="transition-transform duration-500 ease-out group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
