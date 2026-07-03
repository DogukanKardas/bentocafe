"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import Magnetic from "@/components/fx/Magnetic";
import Particles from "@/components/fx/Particles";
import type { SiteContent } from "@/lib/defaults";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero({
  site,
  image,
}: {
  site: SiteContent;
  image: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const [firstWord, ...restWords] = site.name.toUpperCase().split(" ");
  const secondLine = restWords.join(" ");

  return (
    <section ref={ref} className="relative h-svh overflow-hidden bg-ink">
      <motion.div
        className="absolute inset-0"
        style={{ y: bgY }}
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1.04, opacity: 1 }}
        transition={{ duration: 2.6, delay: 1.6, ease: EASE }}
      >
        <Image
          src={image}
          alt="Sushi arranged on a dark wooden counter"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* Cinematic vignette */}
      <div className="absolute inset-0 bg-ink/55" aria-hidden="true" />
      <div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent"
        aria-hidden="true"
      />

      <Particles />

      {/* Vertical Japanese accent */}
      <motion.span
        className="writing-vertical absolute right-8 top-1/2 hidden -translate-y-1/2 font-jp text-sm tracking-[0.6em] text-gold/70 lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 3.2, ease: EASE }}
        aria-hidden="true"
      >
        一期一会
      </motion.span>

      <motion.div
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <motion.p
          className="mb-8 font-jp text-sm tracking-[0.7em] text-gold"
          initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.4, delay: 2.4, ease: EASE }}
        >
          {site.nameJP}
        </motion.p>

        <h1 className="font-serif font-light leading-[0.95] text-ivory">
          <span className="block overflow-hidden">
            <motion.span
              className="block text-6xl tracking-[0.08em] sm:text-8xl lg:text-[9rem]"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.6, delay: 2.6, ease: EASE }}
            >
              {firstWord}
            </motion.span>
          </span>
          {secondLine && (
            <span className="block overflow-hidden">
              <motion.span
                className="block text-6xl italic tracking-[0.08em] text-gold-light sm:text-8xl lg:text-[9rem]"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.6, delay: 2.8, ease: EASE }}
              >
                {secondLine}
              </motion.span>
            </span>
          )}
        </h1>

        <motion.p
          className="mt-10 max-w-md text-sm font-extralight leading-relaxed tracking-[0.15em] text-ivory/80 sm:text-base"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 3.2, ease: EASE }}
        >
          {site.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 3.5, ease: EASE }}
          className="mt-12"
        >
          <Magnetic strength={0.4}>
            <Link
              href="#reservation"
              className="inline-block border border-ivory/40 px-10 py-4 text-[11px] uppercase tracking-[0.4em] text-ivory transition-all duration-700 hover:border-gold hover:bg-gold hover:text-ink"
            >
              Reserve a Seat
            </Link>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 4, ease: EASE }}
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-ivory/50">
          Scroll
        </span>
        <span className="block h-12 w-px overflow-hidden bg-ivory/10">
          <span className="scroll-hint block h-full w-full bg-gold/80" />
        </span>
      </motion.div>
    </section>
  );
}
