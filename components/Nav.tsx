"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import Magnetic from "@/components/fx/Magnetic";
import type { SiteContent } from "@/lib/defaults";

const EASE = [0.22, 1, 0.36, 1] as const;

const LINKS = [
  { href: "#philosophy", label: "Philosophy", jp: "哲学" },
  { href: "#chef", label: "The Chef", jp: "料理長" },
  { href: "#omakase", label: "Omakase", jp: "おまかせ" },
  { href: "#menu", label: "Menu", jp: "献立" },
  { href: "#gallery", label: "Gallery", jp: "写真" },
  { href: "#location", label: "Location", jp: "場所" },
];

export default function Nav({ site }: { site: SiteContent }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-[70] transition-colors duration-700 ${
          scrolled && !open
            ? "bg-ink/80 backdrop-blur-md"
            : "bg-transparent"
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, delay: 2.2, ease: EASE }}
      >
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-6 sm:px-10">
          <Link
            href="/"
            className="flex items-baseline gap-3"
            onClick={() => setOpen(false)}
          >
            <span className="font-serif text-lg tracking-[0.35em] text-ivory">
              {site.name.toUpperCase()}
            </span>
            <span className="hidden font-jp text-[11px] tracking-[0.3em] text-gold sm:inline">
              {site.nameJP}
            </span>
          </Link>

          <div className="flex items-center gap-6 sm:gap-10">
            <Magnetic>
              <Link
                href="#reservation"
                onClick={() => setOpen(false)}
                className="hidden border border-gold/60 px-6 py-2.5 text-[11px] uppercase tracking-[0.3em] text-gold transition-colors duration-500 hover:bg-gold hover:text-ink sm:inline-block"
              >
                Reserve
              </Link>
            </Magnetic>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="group flex h-10 w-10 flex-col items-center justify-center gap-[7px]"
            >
              <span
                className={`h-px w-7 bg-ivory transition-all duration-500 ${
                  open ? "translate-y-1 rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-7 bg-ivory transition-all duration-500 ${
                  open ? "-translate-y-1 -rotate-45" : "group-hover:w-5"
                }`}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-ink"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="flex h-full flex-col justify-center px-8 sm:px-24">
              <nav className="flex flex-col gap-2">
                {LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.15 + i * 0.08,
                      ease: EASE,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-6 py-2"
                    >
                      <span className="font-serif text-4xl font-light text-ivory transition-colors duration-500 group-hover:text-gold sm:text-6xl">
                        {link.label}
                      </span>
                      <span className="font-jp text-sm tracking-[0.3em] text-ivory-dim transition-colors duration-500 group-hover:text-gold">
                        {link.jp}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                className="mt-16 flex flex-col gap-2 text-sm text-ivory-dim"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1, delay: 0.7, ease: EASE }}
              >
                <span>
                  {site.address.street}, {site.address.city}
                </span>
                <a
                  href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                  className="transition-colors hover:text-gold"
                >
                  {site.phone}
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
