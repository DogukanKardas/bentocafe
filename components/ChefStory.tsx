import Reveal from "@/components/fx/Reveal";
import ParallaxImage from "@/components/fx/ParallaxImage";
import SectionHeading from "@/components/SectionHeading";
import type { SectionsContent } from "@/lib/defaults";

export default function ChefStory({
  data,
  image,
}: {
  data: SectionsContent["chef"];
  image: string;
}) {
  return (
    <section id="chef" className="relative bg-ink py-32 sm:py-48">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <div className="grid grid-cols-1 items-center gap-20 lg:grid-cols-12 lg:gap-8">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <ParallaxImage
              src={image}
              alt="Chef working at the counter"
              className="aspect-[3/4] w-full"
              sizes="(min-width: 1024px) 40vw, 100vw"
              travel={10}
            />
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
            <SectionHeading index="03" jp="料理長" title={data.name} />

            <Reveal delay={0.2} y={16}>
              <p className="mt-3 text-[11px] uppercase tracking-[0.4em] text-ivory-dim">
                {data.role} — <span className="font-jp">{data.jp}</span>
              </p>
            </Reveal>

            <div className="mt-12 flex max-w-xl flex-col gap-6">
              {data.story.map((paragraph, i) => (
                <Reveal key={i} delay={0.1 * i} y={28}>
                  <p className="text-base font-light leading-loose text-ivory/75">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.35} y={30}>
              <blockquote className="mt-14 border-l border-gold/50 pl-8">
                <p className="font-serif text-2xl font-light italic leading-relaxed text-gold-light">
                  &ldquo;{data.quote}&rdquo;
                </p>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
