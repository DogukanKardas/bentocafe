"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Preloader({
  name,
  nameJP,
}: {
  name: string;
  nameJP: string;
}) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 2100);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 1, ease: EASE }}
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.span
              className="font-jp text-2xl tracking-[0.5em] text-gold"
              initial={{ opacity: 0, letterSpacing: "0.9em" }}
              animate={{ opacity: 1, letterSpacing: "0.5em" }}
              transition={{ duration: 1.4, ease: EASE }}
            >
              {nameJP}
            </motion.span>
            <motion.div
              className="h-px w-32 origin-left bg-gold/50"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.6, delay: 0.3, ease: EASE }}
            />
            <motion.span
              className="font-serif text-sm uppercase tracking-[0.4em] text-ivory/60"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: EASE }}
            >
              {name}
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
