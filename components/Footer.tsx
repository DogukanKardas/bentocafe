import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/fx/Reveal";
import type { SiteContent } from "@/lib/defaults";

export default function Footer({ site }: { site: SiteContent }) {
  return (
    <footer className="relative border-t border-ivory/10 bg-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-24 sm:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
          <Reveal y={24} className="lg:col-span-4">
            <div>
              <Image
                src="/logo.png"
                alt={`${site.name} logo`}
                width={88}
                height={88}
                className="opacity-90"
              />
              <p className="mt-6 font-serif text-lg font-light tracking-[0.2em] text-ivory">
                {site.name.toUpperCase()}
              </p>
              <p className="mt-1 font-jp text-xs tracking-[0.3em] text-gold/70">
                {site.nameJP}
              </p>
            </div>
          </Reveal>

          <Reveal y={24} delay={0.1} className="lg:col-span-3 lg:col-start-6">
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.35em] text-ivory-dim">
                Contact
              </h3>
              <ul className="mt-5 space-y-3 text-sm font-light text-ivory/75">
                <li>
                  <a
                    href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                    className="transition-colors duration-500 hover:text-gold"
                  >
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="transition-colors duration-500 hover:text-gold"
                  >
                    {site.email}
                  </a>
                </li>
                <li className="text-ivory-dim">
                  {site.address.street}, {site.address.city},{" "}
                  {site.address.region}
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal y={24} delay={0.2} className="lg:col-span-3 lg:col-start-10">
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.35em] text-ivory-dim">
                Follow
              </h3>
              <ul className="mt-5 space-y-3 text-sm font-light">
                {site.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 text-ivory/75 transition-colors duration-500 hover:text-gold"
                    >
                      <span className="h-px w-6 bg-ivory/30 transition-all duration-500 group-hover:w-10 group-hover:bg-gold" />
                      {social.label}
                    </a>
                  </li>
                ))}
                <li>
                  <Link
                    href="#reservation"
                    className="group inline-flex items-center gap-3 text-ivory/75 transition-colors duration-500 hover:text-gold"
                  >
                    <span className="h-px w-6 bg-ivory/30 transition-all duration-500 group-hover:w-10 group-hover:bg-gold" />
                    Reservations
                  </Link>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal y={16} delay={0.3}>
          <div className="mt-24 flex flex-col justify-between gap-4 border-t border-ivory/10 pt-8 sm:flex-row">
            <p className="text-xs font-light tracking-[0.15em] text-ivory-dim/60">
              © {new Date().getFullYear()} {site.name}, {site.address.city},{" "}
              {site.address.country}
            </p>
            <p className="font-jp text-xs tracking-[0.4em] text-gold/40">
              一期一会 — one meeting, one moment
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
