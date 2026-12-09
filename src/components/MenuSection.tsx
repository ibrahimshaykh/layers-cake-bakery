"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import ScrollTrigger from "gsap/ScrollTrigger";
import { menu, menuCategories, type MenuItem } from "@/content/site";
import LayersLogo from "./LayersLogo";
import Reveal from "./Reveal";

type CakeFilter = (typeof menu.cakeFilters)[number]["id"];

function ItemPhoto({ item }: { item: MenuItem }) {
  if (item.image) {
    return (
      <Image
        src={item.image}
        alt={`${item.name} from Layers`}
        fill
        sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
    );
  }
  // layers.pk has no photo for this item yet (it serves a logo placeholder),
  // so show a designed tile rather than a blank white card.
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[radial-gradient(120%_90%_at_50%_30%,#4a2b1d_0%,#24150e_100%)]">
      <LayersLogo className="w-1/2 text-[#b39a6b]" />
      <span className="text-[9px] tracking-[0.4em] text-cream/45 uppercase">Photo coming soon</span>
    </div>
  );
}

export default function MenuSection() {
  const [categoryId, setCategoryId] = useState(menuCategories[0].id);
  const [cakeFilter, setCakeFilter] = useState<CakeFilter>("all");
  const [showAll, setShowAll] = useState(false);

  const category = menuCategories.find((c) => c.id === categoryId) ?? menuCategories[0];
  const isCakes = category.id === "cakes";
  const matching = category.items.filter((i) => !isCakes || cakeFilter === "all" || i.family === cakeFilter);
  const shown = showAll ? matching : matching.slice(0, menu.initialCount);

  const pickCategory = (id: string) => {
    setCategoryId(id);
    setCakeFilter("all");
    setShowAll(false);
  };

  // Switching category or showing more changes the page height. Everything
  // below (the backdrop's colour stops, the reveals) is keyed to scroll
  // positions, so remeasure once the new layout is in.
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [categoryId, cakeFilter, showAll]);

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

        {/* Category bar, in layers.pk's order. Scrolls sideways on phones. */}
        <Reveal delay={0.15} className="mt-10">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0"
            data-lenis-prevent
          >
            {menuCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={c.id === categoryId}
                onClick={() => pickCategory(c.id)}
                className={`min-h-12 shrink-0 rounded-full px-6 text-[11px] font-bold tracking-[0.2em] uppercase transition-colors duration-300 ${
                  c.id === categoryId
                    ? "bg-espresso text-cream"
                    : "bg-white/45 text-ink/75 hover:bg-white/70"
                }`}
              >
                {c.label}
                <span className={`ml-2 ${c.id === categoryId ? "text-cream/50" : "text-ink/40"}`}>{c.items.length}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          {isCakes ? (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter the cakes">
              {menu.cakeFilters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={cakeFilter === f.id}
                  onClick={() => {
                    setCakeFilter(f.id);
                    setShowAll(false);
                  }}
                  className={`min-h-10 rounded-full border px-4 text-[10px] font-bold tracking-[0.22em] uppercase transition-colors duration-300 ${
                    cakeFilter === f.id ? "border-ink/60 text-ink" : "border-ink/15 text-ink/55 hover:border-ink/40"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          ) : (
            <p className="text-sm text-ink/60">{category.blurb}</p>
          )}
          <span className="text-[10px] font-bold tracking-[0.22em] text-ink/55 uppercase md:text-[11px]">
            {matching.length} {category.label.toLowerCase()} · from{" "}
            {matching.reduce((min, i) => (Number(i.price.replace(/\D/g, "")) < Number(min.replace(/\D/g, "")) ? i.price : min), matching[0]?.price ?? "")}
          </span>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((item, i) => (
            <Reveal
              key={`${category.id}-${item.id}`}
              as="article"
              delay={(i % 3) * 0.08}
              className="group flex flex-col rounded-[2rem] border border-white/70 bg-[linear-gradient(180deg,rgb(255_255_255/0.62),rgb(255_255_255/0.32))] p-4 shadow-[0_30px_60px_-40px_rgb(58_35_24/0.35)] backdrop-blur-sm transition-transform duration-500 ease-out hover:-translate-y-1"
            >
              <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
                <ItemPhoto item={item} />
                <span className="absolute top-4 left-4 rounded-full bg-cream/85 px-3 py-1 text-[10px] font-bold tracking-[0.3em] text-cocoa backdrop-blur">
                  {String(category.items.indexOf(item) + 1).padStart(2, "0")}
                </span>
                {item.tag && (
                  <span className="absolute top-4 right-4 rounded-full bg-espresso/85 px-3 py-1 text-[9px] font-bold tracking-[0.2em] text-cream uppercase backdrop-blur">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col px-3 pt-6 pb-3">
                {item.kicker && <p className="mb-2 text-[10px] tracking-[0.3em] text-caramel uppercase">{item.kicker}</p>}
                <h3 className="font-display text-xl leading-tight text-ink">{item.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">{item.description}</p>
                <div className="mt-auto flex items-end justify-between border-t border-ink/12 pt-5">
                  <div>
                    <p className="text-[9px] tracking-[0.2em] text-ink/45 uppercase">{category.unit}</p>
                    <p className="mt-1 font-display text-lg text-ink">{item.price}</p>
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
              {showAll ? "Show fewer" : `Show all ${matching.length} ${category.label.toLowerCase()}`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
