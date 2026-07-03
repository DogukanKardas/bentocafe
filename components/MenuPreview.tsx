import Reveal from "@/components/fx/Reveal";
import SectionHeading from "@/components/SectionHeading";
import type { MenuContent } from "@/lib/defaults";

export default function MenuPreview({ data }: { data: MenuContent }) {
  const { teishoku, sushi } = data;

  return (
    <section id="menu" className="relative bg-coal py-32 sm:py-48">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        {/* ---- Teishoku Set Menu ---- */}
        <SectionHeading index="06" jp={teishoku.jp} title={teishoku.title} />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {teishoku.intro.map((paragraph, i) => (
            <Reveal
              key={i}
              delay={0.1 * i}
              y={24}
              className="lg:col-span-5"
            >
              <p className="text-sm font-light leading-loose text-ivory-dim">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 gap-20 lg:grid-cols-12 lg:gap-8">
          {/* Step 1 — mains */}
          <div className="lg:col-span-7">
            <Reveal y={20}>
              <h3 className="flex items-baseline gap-4 text-[11px] uppercase tracking-[0.35em] text-gold">
                <span className="font-serif text-lg normal-case tracking-normal text-gold-light">
                  ①
                </span>
                {teishoku.stepOneLabel}
              </h3>
            </Reveal>
            <div className="mt-8 flex flex-col">
              {teishoku.mains.map((item, i) => (
                <Reveal key={item.name} delay={0.08 * i} y={28}>
                  <div className="group grid grid-cols-12 items-baseline gap-4 border-t border-ivory/10 py-8 last:border-b">
                    <div className="col-span-9 sm:col-span-10">
                      <h4 className="font-serif text-xl font-light text-ivory transition-colors duration-500 group-hover:text-gold sm:text-2xl">
                        {item.name}
                      </h4>
                      {item.description && (
                        <p className="mt-2 text-xs font-light uppercase tracking-[0.2em] text-ivory-dim">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <span className="col-span-3 text-right font-serif text-xl font-light text-gold-light sm:col-span-2">
                      {item.price}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Step 2 — bases */}
          <div className="lg:col-span-4 lg:col-start-9">
            <Reveal y={20}>
              <h3 className="flex items-baseline gap-4 text-[11px] uppercase tracking-[0.35em] text-gold">
                <span className="font-serif text-lg normal-case tracking-normal text-gold-light">
                  ②
                </span>
                {teishoku.stepTwoLabel}
              </h3>
            </Reveal>
            <div className="mt-8 flex flex-col">
              {teishoku.bases.map((base, i) => (
                <Reveal key={base.name} delay={0.08 * i} y={20}>
                  <div className="flex items-baseline justify-between border-t border-ivory/10 py-5 last:border-b">
                    <span className="font-serif text-lg font-light text-ivory">
                      {base.name}
                    </span>
                    <span className="text-sm font-light text-gold/80">
                      {base.extra}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.3} y={16}>
              <p className="mt-8 text-xs font-light leading-relaxed tracking-[0.1em] text-ivory-dim/80">
                {teishoku.note}
              </p>
            </Reveal>
          </div>
        </div>

        {/* ---- Sushi Bar Menu ---- */}
        <div className="mt-32 border-t border-ivory/10 pt-24">
          <SectionHeading index="07" jp={sushi.jp} title={sushi.title} />

          <div className="mt-6">
            <Reveal delay={0.15} y={16}>
              <p className="text-sm font-light text-ivory-dim">{sushi.note}</p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {sushi.items.map((item, i) => (
              <Reveal key={item.name} delay={0.1 * i} y={32}>
                <div className="group flex h-full flex-col justify-between border border-ivory/10 p-8 transition-colors duration-700 hover:border-gold/40">
                  <h4 className="font-serif text-2xl font-light leading-snug text-ivory transition-colors duration-500 group-hover:text-gold">
                    {item.name}
                  </h4>
                  <p className="mt-8 font-serif text-2xl font-light text-gold-light">
                    {item.price}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
