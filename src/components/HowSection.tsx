import { how } from "@/content/site";
import Reveal from "./Reveal";

export default function HowSection() {
  return (
    <section id="how" className="px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <Reveal as="h2" className="max-w-3xl font-display text-[12vw] leading-[0.88] text-ink md:text-[5.2vw] lg:text-[4.6rem]">
            {how.title}
          </Reveal>
          <Reveal delay={0.1} className="text-[10px] tracking-[0.4em] text-ink/45 uppercase md:text-xs">
            {how.eyebrow}
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {how.steps.map((s, i) => (
            <Reveal
              key={s.step}
              delay={i * 0.08}
              className="rounded-[1.75rem] border border-white/50 bg-white/40 p-6 shadow-[0_24px_50px_-36px_rgb(58_35_24/0.35)] backdrop-blur-sm"
            >
              <span className="text-xs font-bold tracking-[0.3em] text-caramel">{s.step}</span>
              <h3 className="mt-6 font-display text-xl leading-snug text-ink">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">{s.body}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {how.features.map((f, i) => (
            <Reveal key={f.title} delay={0.2 + i * 0.06} className="rounded-[1.75rem] border border-ink/15 p-6">
              <h3 className="text-xs font-bold tracking-[0.24em] text-ink uppercase">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">{f.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
