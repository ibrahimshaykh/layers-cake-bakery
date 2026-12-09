"use client";

import { useEffect, useState } from "react";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";
import { flavors, menu } from "@/content/site";
import Reveal from "./Reveal";

type FilterId = (typeof menu.filters)[number]["id"];

export default function MenuSection() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [showAll, setShowAll] = useState(false);
  const matching = flavors.filter((f) => filter === "all" || f.family === filter);
  const shown = showAll ? matching : matching.slice(0, menu.initialCount);

  // Showing more cakes, or fewer, changes the page height. Everything below
  // (the backdrop's colour stops, the reveals) is keyed to scroll positions,
  // so remeasure once the new layout is in.
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [filter, showAll]);

  return (
    <section id="menu" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="text-[10px] tracking-[0.4em] text-ink/50 uppercase md:text-xs">{menu.eyebrow}</p>
            <h2 className="mt-2 font-display text-[15vw] leading-[0.85] text-ink md:text-[6.5vw] lg:text-[5.6rem]">
              {menu.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-sm text-sm leading-relaxed text-ink/65">
            {menu.sub}
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter the menu">
            {menu.filters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`min-h-11 rounded-full border px-5 text-[10px] font-bold tracking-[0.22em] uppercase transition-colors duration-300 md:text-[11px] ${
                  filter === f.id
                    ? "border-espresso bg-espresso text-cream"
                    : "border-ink/20 text-ink/70 hover:border-ink/50"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <span className="text-[10px] font-bold tracking-[0.22em] text-ink/60 uppercase md:text-[11px]">
            {matching.length} cakes · {menu.size} each
          </span>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((f, i) => (
            <Reveal
              key={f.id}
              as="article"
              delay={(i % 3) * 0.08}
              className="group flex flex-col rounded-[2rem] border border-white/70 bg-[linear-gradient(180deg,rgb(255_255_255/0.62),rgb(255_255_255/0.32))] p-4 shadow-[0_30px_60px_-40px_rgb(58_35_24/0.35)] backdrop-blur-sm transition-transform duration-500 ease-out hover:-translate-y-1"
            >
              <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
                <Image
                  src={f.image}
                  alt={`${f.name} cake from Layers`}
                  fill
                  sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-cream/85 px-3 py-1 text-[10px] font-bold tracking-[0.3em] text-cocoa backdrop-blur">
                  {String(flavors.indexOf(f) + 1).padStart(2, "0")}
                </span>
                {f.tag && (
                  <span className="absolute top-4 right-4 rounded-full bg-espresso/85 px-3 py-1 text-[9px] font-bold tracking-[0.2em] text-cream uppercase backdrop-blur">
                    {f.tag}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col px-3 pt-6 pb-3">
                <p className="text-[10px] tracking-[0.3em] text-caramel uppercase">{f.kicker}</p>
                <h3 className="mt-2 font-display text-xl leading-tight text-ink">{f.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">{f.description}</p>
                <div className="mt-auto flex items-end justify-between border-t border-ink/12 pt-5">
                  <div>
                    <p className="text-[9px] tracking-[0.2em] text-ink/45 uppercase">Whole cake · {menu.size}</p>
                    <p className="mt-1 font-display text-lg text-ink">{f.price}</p>
                  </div>
                  <a href="#locations" className="text-[10px] font-bold tracking-[0.24em] text-ink/80 uppercase">
                    Order <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {matching.length > menu.initialCount && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="min-h-12 rounded-full border border-ink/25 px-8 text-[11px] font-bold tracking-[0.22em] text-ink uppercase transition-colors hover:border-ink/60"
            >
              {showAll ? "Show fewer" : `Show all ${matching.length} cakes`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
