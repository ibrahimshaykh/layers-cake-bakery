import { celebrations } from "@/content/site";
import Reveal from "./Reveal";

export default function CelebrationsSection() {
  return (
    <section id="celebrations" className="px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal as="h2" className="max-w-2xl font-display text-[12vw] leading-[0.88] text-ink md:text-[5.2vw] lg:text-[4.6rem]">
            {celebrations.title}
          </Reveal>
          <Reveal delay={0.1} className="max-w-sm text-sm leading-relaxed text-ink/65">
            {celebrations.sub}
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {celebrations.offers.map((o, i) => (
            <Reveal
              key={o.title}
              delay={i * 0.08}
              className="group flex min-h-64 flex-col justify-between rounded-[2rem] border border-ink/15 bg-white/12 p-8 md:p-10"
            >
              <div>
                <h3 className="font-display text-3xl text-ink md:text-4xl">{o.title}</h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/65">{o.body}</p>
              </div>
              <a href="#locations" className="mt-10 text-[11px] tracking-[0.3em] text-ink/75 uppercase">
                {o.cta} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <p className="text-[10px] tracking-[0.4em] text-ink/45 uppercase md:text-xs">{celebrations.cardsEyebrow}</p>
          <h3 className="mt-3 font-display text-3xl text-ink md:text-4xl">{celebrations.cardsTitle}</h3>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {celebrations.cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.05} className="flex flex-col rounded-[1.5rem] border border-ink/15 p-5">
              <h4 className="font-display text-base text-ink">{c.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{c.body}</p>
              <p className="mt-auto pt-4 text-[11px] font-bold tracking-[0.24em] text-ink/80 uppercase">{c.price}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
