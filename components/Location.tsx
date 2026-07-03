import Reveal from "@/components/fx/Reveal";
import SectionHeading from "@/components/SectionHeading";
import type { SiteContent } from "@/lib/defaults";

export default function Location({ site }: { site: SiteContent }) {
  const { address } = site;

  return (
    <section id="location" className="relative bg-ink py-32 sm:py-48">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHeading index="11" jp="場所" title="Kitsilano" />

            <Reveal delay={0.2} y={24}>
              <address className="mt-10 text-base font-light not-italic leading-loose text-ivory/80">
                {address.street}
                <br />
                {address.city}, {address.region} {address.postalCode}
                <br />
                {address.country}
              </address>
            </Reveal>

            <Reveal delay={0.3} y={24}>
              <div className="mt-12">
                <h3 className="text-[10px] uppercase tracking-[0.35em] text-ivory-dim">
                  Hours
                </h3>
                <ul className="mt-5">
                  {site.hours.map((row) => (
                    <li
                      key={row.days}
                      className="flex justify-between gap-6 border-t border-ivory/10 py-3.5 text-sm font-light first:border-t-0 first:pt-0"
                    >
                      <span className="text-ivory/70">{row.days}</span>
                      <span
                        className={
                          row.hours === "Closed"
                            ? "text-ivory-dim/60"
                            : "text-gold-light"
                        }
                      >
                        {row.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal y={40} className="h-full">
              <div className="relative h-96 w-full overflow-hidden lg:h-full lg:min-h-[28rem]">
                <iframe
                  title={`Map to ${site.name}`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`}
                  className="h-full w-full border-0 opacity-80 grayscale invert-[0.9] hue-rotate-180 transition-opacity duration-700 hover:opacity-100"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
