"use client";

import { useState } from "react";
import { brand, footer, newsletter } from "@/content/site";
import Reveal from "./Reveal";
import LayersLogo from "./LayersLogo";

export default function NewsletterFooter() {
  const [joined, setJoined] = useState(false);

  return (
    <>
      <section id="newsletter" className="px-5 py-28 md:px-10 md:py-40">
        <Reveal className="mx-auto max-w-4xl">
          <h2 className="font-display text-[12vw] leading-[0.9] text-ink md:text-[4.6rem]">
            {newsletter.titleStart}
            <br />
            <span className="ml-[12%] text-caramel">{newsletter.titleAccent}</span>
          </h2>
          {joined ? (
            <p className="mt-10 text-base text-ink/80">You&apos;re on the list. See you at the next drop.</p>
          ) : (
            <form
              className="mt-10 flex max-w-2xl flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                setJoined(true);
              }}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="you@email.com"
                className="min-h-14 flex-1 rounded-full border border-cream/30 bg-cream/10 px-6 text-base text-cream placeholder:text-cream/50 focus:border-cream/70 focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-14 rounded-full bg-cream px-9 text-xs font-bold tracking-[0.24em] text-espresso uppercase transition-transform duration-300 hover:-translate-y-0.5"
              >
                Join
              </button>
            </form>
          )}
          <p className="mt-4 pl-2 text-xs text-ink/60">{newsletter.note}</p>
        </Reveal>
      </section>

      <footer className="border-t border-cream/12 px-5 pt-20 pb-10 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
            <div>
              <LayersLogo className="w-40 text-cream" />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">{footer.blurb}</p>
            </div>
            {footer.columns.map((col) => (
              <div key={col.title}>
                <p className="text-[10px] tracking-[0.35em] text-cream/45 uppercase">{col.title}</p>
                <ul className="mt-5 space-y-4">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="story-link text-sm text-cream/80 hover:text-cream">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-16 flex flex-col gap-3 border-t border-cream/12 pt-8 text-[10px] tracking-[0.3em] text-cream/45 uppercase md:flex-row md:justify-between">
            <span>
              © {new Date().getFullYear()} {brand.fullName} · {footer.bottomLeft}
            </span>
            <span>{footer.bottomRight}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
