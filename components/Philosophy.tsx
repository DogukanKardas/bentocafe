import Reveal from "@/components/fx/Reveal";
import ParallaxImage from "@/components/fx/ParallaxImage";
import SectionHeading from "@/components/SectionHeading";
import type { SectionsContent } from "@/lib/defaults";

export default function Philosophy({
  data,
  image,
}: {
  data: SectionsContent["philosophy"];
  image: string;
}) {
  return (
    <section id="philosophy" className="relative bg-ink py-32 sm:py-48">
      {/* Oversized kanji watermark */}
      <Reveal
        className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 select-none"
        duration={2}
        blur={12}
        y={0}
      >
        <span
          className="font-jp text-[16rem] leading-none text-ivory/[0.04] sm:text-[26rem]"
          aria-hidden="true"
        >
          {data.kanji}
        </span>
      </Reveal>

      <div className="relative mx-auto max-w-[1600px] px-6 sm:px-10">
        <SectionHeading index="01" jp="哲学" title="Philosophy" align="center" />

        <Reveal delay={0.2} y={16}>
          <p className="mt-4 text-center text-[11px] uppercase tracking-[0.4em] text-ivory-dim">
            {data.kanjiMeaning}
          </p>
        </Reveal>

        <div className="mx-auto mt-24 grid max-w-6xl grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <ParallaxImage
            src={image}
            alt="A single piece of nigiri on dark stone"
            className="aspect-[3/4] w-full"
            sizes="(min-width: 1024px) 45vw, 100vw"
            travel={10}
          />

          <div className="flex flex-col gap-12">
            {data.lines.map((line, i) => (
              <Reveal key={i} delay={0.15 * i} y={40}>
                <p className="border-l border-gold/30 pl-8 font-serif text-xl font-light leading-relaxed text-ivory/85 sm:text-2xl">
                  {line}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
