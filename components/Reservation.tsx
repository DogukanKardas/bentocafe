"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "@/components/fx/Reveal";
import Magnetic from "@/components/fx/Magnetic";
import SectionHeading from "@/components/SectionHeading";
import type { SiteContent } from "@/lib/defaults";

const EASE = [0.22, 1, 0.36, 1] as const;

function Field({
  label,
  name,
  type = "text",
  required = true,
  children,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <label className="group relative flex flex-col gap-3">
      <span className="text-[10px] uppercase tracking-[0.35em] text-ivory-dim transition-colors duration-500 group-focus-within:text-gold">
        {label}
      </span>
      {children ?? (
        <input
          type={type}
          name={name}
          required={required}
          className="border-b border-ivory/20 bg-transparent pb-3 text-base font-light text-ivory outline-none transition-colors duration-500 focus:border-gold"
        />
      )}
    </label>
  );
}

export default function Reservation({ site }: { site: SiteContent }) {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Wire to Supabase or a booking provider later.
    setSubmitted(true);
  }

  return (
    <section id="reservation" className="relative bg-coal py-32 sm:py-48">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHeading index="10" jp="予約" title="Reserve" />
            <Reveal delay={0.2} y={24}>
              <p className="mt-10 max-w-sm text-base font-light leading-loose text-ivory/75">
                Twelve seats are released thirty days ahead. For requests
                within 48 hours, call the restaurant directly.
              </p>
            </Reveal>
            <Reveal delay={0.3} y={20}>
              <div className="mt-10 flex flex-col gap-2 text-sm font-light text-ivory-dim">
                <a
                  href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                  className="transition-colors duration-500 hover:text-gold"
                >
                  {site.phone}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors duration-500 hover:text-gold"
                >
                  {site.email}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.4} y={20}>
              <p className="mt-10 max-w-sm text-xs font-light leading-relaxed text-ivory-dim/70">
                {site.reservationPolicy}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="thanks"
                  className="flex min-h-[24rem] flex-col items-start justify-center"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: EASE }}
                >
                  <span className="font-jp text-3xl text-gold">感謝</span>
                  <h3 className="mt-6 font-serif text-3xl font-light text-ivory sm:text-4xl">
                    Your request has been received.
                  </h3>
                  <p className="mt-4 max-w-md text-sm font-light leading-loose text-ivory-dim">
                    We confirm every reservation personally, by phone or
                    email, within a few hours. Nothing is booked until you
                    hear from us.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="grid grid-cols-1 gap-12 sm:grid-cols-2"
                >
                  <Reveal y={24}>
                    <Field label="Name" name="name" />
                  </Reveal>
                  <Reveal y={24} delay={0.08}>
                    <Field label="Email" name="email" type="email" />
                  </Reveal>
                  <Reveal y={24} delay={0.16}>
                    <Field label="Date" name="date" type="date" />
                  </Reveal>
                  <Reveal y={24} delay={0.24}>
                    <Field label="Guests" name="guests">
                      <select
                        name="guests"
                        required
                        defaultValue="2"
                        className="border-b border-ivory/20 bg-transparent pb-3 text-base font-light text-ivory outline-none transition-colors duration-500 focus:border-gold [&>option]:bg-coal"
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? "guest" : "guests"}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </Reveal>
                  <Reveal y={24} delay={0.32} className="sm:col-span-2">
                    <Field label="Notes — allergies, occasions" name="notes" required={false}>
                      <textarea
                        name="notes"
                        rows={3}
                        className="resize-none border-b border-ivory/20 bg-transparent pb-3 text-base font-light text-ivory outline-none transition-colors duration-500 focus:border-gold"
                      />
                    </Field>
                  </Reveal>
                  <Reveal y={24} delay={0.4} className="sm:col-span-2">
                    <Magnetic strength={0.25}>
                      <button
                        type="submit"
                        className="border border-gold/60 px-12 py-4 text-[11px] uppercase tracking-[0.4em] text-gold transition-colors duration-700 hover:bg-gold hover:text-ink"
                      >
                        Request a Table
                      </button>
                    </Magnetic>
                  </Reveal>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
