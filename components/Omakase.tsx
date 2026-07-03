import Link from "next/link";
import Reveal from "@/components/fx/Reveal";
import ParallaxImage from "@/components/fx/ParallaxImage";
import SectionHeading from "@/components/SectionHeading";
import type { SectionsContent } from "@/lib/defaults";

export default function Omakase({
  data,
  image,
}: {
  data: SectionsContent["omakase"];
  image: string;
}) {
  return (
    <section id="omakase" className="relative overflow-hidden bg-coal">
      {/* Full-bleed cinematic banner */}
      <ParallaxImage
        src={image}
        alt="Chopsticks lifting a piece of sushi"
        className="h-[50vh] w-full sm:h-[70vh]"
        sizes="100vw"
        travel={16}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[50vh] bg-ink/40 sm:h-[70vh]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1600px] px-6 py-32 sm:px-10 sm:py-48">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHeading index="04" jp={data.jp} title={data.title} />
            <Reveal delay={0.2} y={24}>
              <p className="mt-10 max-w-sm text-base font-light leading-loose text-ivory/75">
                {data.intro}
              </p>
            </Reveal>
            <Reveal delay={0.3} y={20}>
              <p className="mt-10 font-serif text-3xl font-light text-gold-light">
                {data.price}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.3em] text-ivory-dim">
                {data.note}
              </p>
            </Reveal>
            <Reveal delay={0.4} y={20}>
              <Link
                href="#reservation"
                className="mt-12 inline-block border border-gold/60 px-8 py-3.5 text-[11px] uppercase tracking-[0.35em] text-gold transition-colors duration-700 hover:bg-gold hover:text-ink"
              >
                Reserve the Counter
              </Link>
            </Reveal>
          </div>

          {/* Course timeline */}
          <div className="lg:col-span-7 lg:col-start-6">
            <div className="flex flex-col">
              {data.courses.map((course, i) => (
                <Reveal key={course.number} delay={0.1 * i} y={36}>
                  <div className="group grid grid-cols-12 items-baseline gap-4 border-t border-ivory/10 py-10 last:border-b">
                    <span className="col-span-2 font-serif text-sm text-gold/60 sm:col-span-1">
                      {course.number}
                    </span>
                    <div className="col-span-10 sm:col-span-7">
                      <h3 className="font-serif text-2xl font-light text-ivory transition-colors duration-500 group-hover:text-gold sm:text-3xl">
                        {course.name}
                      </h3>
                      <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-ivory-dim">
                        {course.description}
                      </p>
                    </div>
                    <span className="col-span-12 pt-2 font-jp text-sm tracking-[0.3em] text-gold/50 sm:col-span-4 sm:pt-0 sm:text-right">
                      {course.jp}
                    </span>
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
