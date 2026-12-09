"use client";

import { useState } from "react";
import { faq } from "@/content/site";
import Reveal from "./Reveal";

export default function FaqSection() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[minmax(0,24rem)_1fr]">
        <Reveal>
          <p className="text-[10px] tracking-[0.4em] text-ink/50 uppercase md:text-xs">{faq.eyebrow}</p>
          <h2 className="mt-3 font-display text-[14vw] leading-[0.88] text-ink md:text-[3.2rem]">{faq.title}</h2>
        </Reveal>

        <Reveal delay={0.1} className="border-t border-ink/20">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="border-b border-ink/20">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-base text-ink md:text-xl">{item.q}</span>
                  <span
                    aria-hidden
                    className={`text-xl text-caramel transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`}
                  >
                    +
                  </span>
                </button>
                {/* Animate height via grid rows, so it fits any answer length. */}
                <div
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-7 text-base leading-relaxed text-ink/70">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
