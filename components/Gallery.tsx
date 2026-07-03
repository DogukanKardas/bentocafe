import Image from "next/image";
import Reveal from "@/components/fx/Reveal";
import SectionHeading from "@/components/SectionHeading";
import type { ImagesContent } from "@/lib/defaults";

export default function Gallery({
  items,
}: {
  items: ImagesContent["gallery"];
}) {
  return (
    <section id="gallery" className="relative bg-ink py-32 sm:py-48">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <SectionHeading index="09" jp="写真" title="The room, the work" />

        <div className="mt-24 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {items.map((image, i) => (
            <Reveal
              key={`${image.src}-${i}`}
              delay={0.08 * i}
              y={40}
              className={i % 5 === 0 ? "col-span-2 lg:col-span-1" : ""}
            >
              <div className="group relative aspect-[4/5] overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-ink/30 transition-opacity duration-700 group-hover:opacity-0"
                  aria-hidden="true"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
