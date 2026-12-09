import { locations } from "@/content/site";
import Reveal from "./Reveal";

export default function LocationsSection() {
  return (
    <section id="locations" className="px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <Reveal as="h2" className="font-display text-[14vw] leading-[0.88] text-ink md:text-[5.2vw] lg:text-[4.6rem]">
            {locations.title}
          </Reveal>
          <Reveal delay={0.1} className="text-sm text-ink/65">
            {locations.sub}
          </Reveal>
        </div>

        <ul className="mt-12 border-t border-ink/15">
          {locations.places.map((p, i) => (
            <Reveal
              key={p.address}
              as="li"
              delay={i * 0.06}
              className="grid gap-2 border-b border-ink/15 py-8 md:grid-cols-[15rem_1fr_auto] md:items-baseline md:gap-8"
            >
              <h3 className="font-display text-3xl text-ink">{p.city}</h3>
              <p className="text-sm text-ink/65">
                <span className="font-semibold text-ink">{p.name}</span> — {p.address}
              </p>
              <p className="text-[11px] tracking-[0.3em] text-ink/50 uppercase">{p.hours}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
