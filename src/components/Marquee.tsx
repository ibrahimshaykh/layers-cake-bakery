import { marquee } from "@/content/site";

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-caramel md:h-8 md:w-8" aria-hidden>
      <path
        d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** A slow, endless ticker of what goes into every cake. */
export default function Marquee() {
  // Two identical runs back to back; the animation slides exactly one run
  // width, so the loop has no seam.
  const run = (hidden: boolean) => (
    <div className="flex shrink-0 items-center gap-10 pr-10 md:gap-16 md:pr-16" aria-hidden={hidden}>
      {marquee.map((item) => (
        <div key={item} className="flex items-center gap-10 md:gap-16">
          <Star />
          <span className="font-display text-2xl whitespace-nowrap text-ink/75 md:text-4xl">{item}</span>
        </div>
      ))}
    </div>
  );

  return (
    <section aria-label="What goes into every cake" className="overflow-hidden border-y border-ink/12 py-7">
      <div className="animate-marquee flex w-max">
        {run(false)}
        {run(true)}
      </div>
    </section>
  );
}
