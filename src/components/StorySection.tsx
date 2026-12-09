import { story } from "@/content/site";
import Reveal from "./Reveal";

export default function StorySection() {
  return (
    <section id="story" className="px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-14">
        <Reveal>
          <p className="text-[10px] tracking-[0.4em] text-ink/50 uppercase md:text-xs">{story.eyebrow}</p>
          <h2 className="mt-4 font-display text-[12vw] leading-[0.9] text-ink md:text-[3.6rem]">{story.title}</h2>
        </Reveal>
        <Reveal delay={0.12} className="space-y-6 text-base leading-relaxed text-ink/70 md:text-lg">
          {story.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="pt-2 text-xs font-bold tracking-[0.3em] text-ink uppercase">{story.signOff}</p>
        </Reveal>
      </div>
    </section>
  );
}
