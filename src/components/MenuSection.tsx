"use client";

import { useState } from "react";
import Image from "next/image";
import { flavors, menu } from "@/content/site";
import Reveal from "./Reveal";

type FilterId = (typeof menu.filters)[number]["id"];

export default function MenuSection() {
  const [filter, setFilter] = useState<FilterId>("all");
  const shown = flavors.filter((f) => filter === "all" || f.family === filter);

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
          <a href="#celebrations" className="text-[10px] font-bold tracking-[0.22em] text-ink uppercase md:text-[11px]">
            Order a whole cake <span aria-hidden>→</span>
          </a>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((f, i) => (
            <Reveal
              key={f.id}
              as="article"
              delay={(i % 3) * 0.08}
              className="group flex flex-col rounded-[2rem] border border-white/70 bg-[linear-gradient(180deg,rgb(255_255_255/0.62),rgb(255_255_255/0.32))] p-7 shadow-[0_30px_60px_-40px_rgb(58_35_24/0.35)] backdrop-blur-sm transition-transform duration-500 ease-out hover:-translate-y-1"
            >
              <div className="flex items-start justify-between">
                <span className="text-[11px] font-bold tracking-[0.3em] text-ink/35">
                  {String(flavors.indexOf(f) + 1).padStart(2, "0")}
                </span>
                {f.tag && (
                  <span className="rounded-full border border-caramel/50 bg-caramel/10 px-3 py-1 text-[9px] font-bold tracking-[0.2em] text-ink/70 uppercase">
                    {f.tag}
                  </span>
                )}
              </div>
              <div className="relative my-6 flex h-52 items-center justify-center">
                <Image
                  src={f.image}
                  alt={f.name}
                  width={800}
                  height={576}
                  sizes="(min-width: 1024px) 220px, 50vw"
                  className="h-48 w-auto max-w-full object-contain [mask-image:linear-gradient(to_bottom,black_78%,transparent)] drop-shadow-[0_24px_24px_rgb(58_35_24/0.28)] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:-rotate-2"
                />
              </div>
              <p className="text-[10px] tracking-[0.3em] text-caramel uppercase">{f.kicker}</p>
              <h3 className="mt-2 font-display text-xl leading-tight text-ink">{f.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">{f.description}</p>
              <div className="mt-auto pt-7">
                <div className="grid grid-cols-2 border-t border-ink/12 pt-5">
                  <div>
                    <p className="text-[9px] tracking-[0.2em] text-ink/45 uppercase">Slice</p>
                    <p className="mt-1 font-display text-lg text-ink">{f.slice}</p>
                  </div>
                  <div>
                    <p className="text-[9px] tracking-[0.2em] text-ink/45 uppercase">Whole cake</p>
                    <p className="mt-1 font-display text-lg text-ink">{f.whole}</p>
                  </div>
                </div>
                <a href="#locations" className="mt-5 inline-block text-[10px] font-bold tracking-[0.24em] text-ink/80 uppercase">
                  Order this cake <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
