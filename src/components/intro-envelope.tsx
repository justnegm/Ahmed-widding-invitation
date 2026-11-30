"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { wedding } from "@/config/wedding";
import { Arch } from "./ornaments/arch";

type Props = { open: boolean; onOpen: () => void };

export function IntroEnvelope({ open, onOpen }: Props) {
  useEffect(() => {
    document.body.classList.toggle("scroll-locked", !open);
    return () => document.body.classList.remove("scroll-locked");
  }, [open]);

  return (
    <AnimatePresence>
      {!open && (
        <motion.div
          key="intro"
          role="dialog"
          aria-modal="true"
          aria-label={wedding.seo.title}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-ivory"
          exit={{ opacity: 0, transition: { duration: 0.7, delay: 0.55 } }}
        >
          {/* two arch "doors" that part on open */}
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 border-l border-gold/40 bg-cream"
            exit={{ x: "100%", transition: { duration: 0.9, ease: [0.65, 0, 0.35, 1] } }}
          />
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 border-r border-gold/40 bg-cream"
            exit={{ x: "-100%", transition: { duration: 0.9, ease: [0.65, 0, 0.35, 1] } }}
          />

          <motion.div
            className="relative z-10 mx-6 flex w-full max-w-sm flex-col items-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.9 } }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.4 } }}
          >
            <div className="relative flex aspect-[300/420] w-full max-w-[300px] flex-col items-center justify-center px-8 text-center">
              <Arch className="absolute inset-0 h-full w-full text-gold" />
              <p className="mb-4 text-sm text-muted">{wedding.ui.introHint}</p>
              <p className="font-ruqaa text-4xl leading-snug text-ink">
                {wedding.groom.ar}
                <span className="my-1 block font-latin text-3xl text-gold-text">&amp;</span>
                {wedding.bride.ar}
              </p>
              <p className="mt-5 text-base text-muted">{wedding.dateDisplayAr}</p>
            </div>

            <button
              type="button"
              onClick={onOpen}
              className="mt-8 rounded-full bg-gold-dark px-8 py-3 text-lg text-ivory shadow-md transition-colors hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-dark"
            >
              {wedding.ui.introCta}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
