import Reveal from "@/components/fx/Reveal";
import ParallaxImage from "@/components/fx/ParallaxImage";
import SectionHeading from "@/components/SectionHeading";
import type { SectionsContent } from "@/lib/defaults";

export default function Craftsmanship({
  data,
  image,
}: {
  data: SectionsContent["craftsmanship"];
  image: string;
}) {
  return (
    <section className="relative bg-coal py-32 sm:py-48">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <SectionHeading index="02" jp={data.jp} title={data.title} />

            <div className="mt-16 flex flex-col">
              {data.items.map((item, i) => (
                <Reveal key={item.title} delay={0.12 * i} y={32}>
                  <div className="group border-t border-ivory/10 py-10 last:border-b">
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-serif text-2xl font-light text-ivory transition-colors duration-500 group-hover:text-gold">
                        {item.title}
                      </h3>
                      <span className="font-jp text-sm tracking-[0.3em] text-gold/60">
                        {item.jp}
                      </span>
                    </div>
                    <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-ivory-dim">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ParallaxImage
              src={image}
              alt="Hands slicing fish with a Japanese knife"
              className="aspect-[4/5] w-full lg:sticky lg:top-24"
              sizes="(min-width: 1024px) 50vw, 100vw"
              travel={14}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
