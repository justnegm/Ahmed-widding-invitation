"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { wedding } from "@/config/wedding";

/** Hero on the watercolour arch image; names sit inside the painted arch. */
export function Hero() {
  return (
    <section aria-label={wedding.seo.title} className="relative w-full">
      <div
        className="relative mx-auto aspect-[1152/2048] w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${wedding.heroImage})` }}
      >
        {/* text area = inside the arch (≈ 13%–85% wide, 20%–62% tall) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="absolute inset-x-[16%] top-[20%] bottom-[40%] flex flex-col items-center justify-center text-center"
        >
          <p className="mb-3 text-base text-muted">{wedding.ui.introHint}</p>
          <h1 className="flex flex-col items-center font-ruqaa text-5xl leading-tight text-ink">
            <span>{wedding.groom.ar}</span>
            <span className="my-1 font-latin text-4xl italic text-gold-text">&amp;</span>
            <span>{wedding.bride.ar}</span>
          </h1>
          <div className="mt-6 h-px w-16 bg-gold" aria-hidden="true" />
          <p className="mt-3 text-lg text-ink/80">{wedding.dateDisplayAr}</p>
          <p dir="ltr" className="latin-caps mt-3 text-[11px] text-gold-text">
            {wedding.groom.en} &amp; {wedding.bride.en}
          </p>
        </motion.div>

        {/* soft fade from the image into the page background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px h-[22%] bg-gradient-to-b from-transparent via-ivory/70 to-ivory"
        />

        {/* scroll cue */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ opacity: { delay: 2, duration: 1 }, y: { delay: 2, duration: 1.8, repeat: Infinity } }}
          className="absolute inset-x-0 bottom-3 flex flex-col items-center text-gold-dark"
        >
          <span dir="ltr" className="latin-caps text-[10px]">Scroll</span>
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </div>
    </section>
  );
}
