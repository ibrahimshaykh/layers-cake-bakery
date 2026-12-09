import { method } from "@/content/site";
import Reveal from "./Reveal";

export default function MethodSection() {
  return (
    <section id="process" className="px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <Reveal as="h2" className="max-w-3xl font-display text-[12vw] leading-[0.88] text-ink md:text-[5.2vw] lg:text-[4.6rem]">
            {method.title}
          </Reveal>
          <Reveal delay={0.1} className="text-[10px] tracking-[0.4em] text-ink/45 uppercase md:text-xs">
            {method.eyebrow}
          </Reveal>
        </div>

        <ol className="mt-14 border-t border-ink/12">
          {method.steps.map((s, i) => (
            <Reveal
              key={s.step}
              as="li"
              delay={i * 0.06}
              className="grid gap-2 border-b border-ink/12 py-8 md:grid-cols-[8rem_20rem_1fr] md:items-baseline md:gap-8 md:py-10"
            >
              <span className="text-xs font-bold tracking-[0.3em] text-caramel">{s.step}</span>
              <h3 className="font-display text-2xl text-ink md:text-[1.7rem]">{s.title}</h3>
              <p className="max-w-md text-base leading-relaxed text-ink/60">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
