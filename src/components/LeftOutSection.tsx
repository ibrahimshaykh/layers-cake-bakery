import { leftOut } from "@/content/site";
import Reveal from "./Reveal";

export default function LeftOutSection() {
  return (
    <section id="ingredients" className="px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-[10px] tracking-[0.4em] text-ink/50 uppercase md:text-xs">{leftOut.eyebrow}</p>
          <h2 className="mt-4 max-w-4xl font-display text-[11vw] leading-[0.9] text-ink md:text-[4.6rem]">
            {leftOut.titleStart} <span className="text-caramel">{leftOut.titleAccent}</span>
            <br />
            {leftOut.titleEnd}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {leftOut.items.map((item, i) => (
            <Reveal
              key={item.in}
              delay={(i % 3) * 0.07}
              className="relative overflow-hidden rounded-[1.75rem] border border-ink/15 bg-white/15 p-7 pb-10"
            >
              <p className="text-sm text-ink/65 line-through decoration-caramel decoration-[1.5px]">{item.out}</p>
              <h3 className="mt-4 font-display text-xl leading-snug text-ink md:text-2xl">{item.in}</h3>
              {/* Oversized number, cropped by the card's bottom-right corner. */}
              <span
                aria-hidden
                className="absolute -right-1 -bottom-6 font-display text-7xl text-ink/[0.07]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
