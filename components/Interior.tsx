import Reveal from "@/components/fx/Reveal";
import ParallaxImage from "@/components/fx/ParallaxImage";
import type { SectionsContent } from "@/lib/defaults";

export default function Interior({
  data,
  image,
}: {
  data: SectionsContent["interior"];
  image: string;
}) {
  return (
    <section className="relative bg-ink">
      <div className="relative">
        <ParallaxImage
          src={image}
          alt="Warm, dim restaurant interior with a wooden counter"
          className="h-[70vh] w-full sm:h-svh"
          sizes="100vw"
          travel={16}
        />
        <div className="absolute inset-0 bg-ink/50" aria-hidden="true" />

        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10">
            <div className="max-w-xl">
              <Reveal y={20} blur={4}>
                <div className="flex items-center gap-4">
                  <span className="text-[10px] tracking-[0.4em] text-gold">
                    08
                  </span>
                  <span className="h-px w-12 bg-gold/40" aria-hidden="true" />
                  <span className="font-jp text-xs tracking-[0.4em] text-gold">
                    {data.jp}
                  </span>
                </div>
              </Reveal>
              <Reveal delay={0.15} y={30}>
                <h2 className="mt-6 font-serif text-4xl font-light leading-tight text-ivory sm:text-6xl">
                  {data.title}
                </h2>
              </Reveal>
              {data.text.map((paragraph, i) => (
                <Reveal key={i} delay={0.25 + 0.12 * i} y={26}>
                  <p className="mt-8 text-base font-light leading-loose text-ivory/80">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
