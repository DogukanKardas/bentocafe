import Reveal from "@/components/fx/Reveal";
import ParallaxImage from "@/components/fx/ParallaxImage";
import SectionHeading from "@/components/SectionHeading";
import type { SectionsContent } from "@/lib/defaults";

export default function Ingredients({
  data,
  image,
}: {
  data: SectionsContent["ingredients"];
  image: string;
}) {
  return (
    <section className="relative bg-ink py-32 sm:py-48">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <ParallaxImage
              src={image}
              alt="Fresh fish at a Japanese market"
              className="aspect-[3/4] w-full"
              sizes="(min-width: 1024px) 40vw, 100vw"
              travel={12}
            />
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading index="05" jp={data.jp} title={data.title} />

            <Reveal delay={0.2} y={24}>
              <p className="mt-10 max-w-md text-base font-light leading-loose text-ivory/75">
                {data.intro}
              </p>
            </Reveal>

            <div className="mt-16 flex flex-col">
              {data.items.map((item, i) => (
                <Reveal key={item.name} delay={0.1 * i} y={28}>
                  <div className="group flex flex-wrap items-baseline justify-between gap-2 border-t border-ivory/10 py-7 last:border-b">
                    <div className="flex items-baseline gap-4">
                      <h3 className="font-serif text-xl font-light text-ivory transition-colors duration-500 group-hover:text-gold">
                        {item.name}
                      </h3>
                      <span className="font-jp text-xs tracking-[0.25em] text-gold/50">
                        {item.jp}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-6 text-xs font-light tracking-[0.15em] text-ivory-dim">
                      <span>{item.origin}</span>
                      <span className="text-gold/70">{item.season}</span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
