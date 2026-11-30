"use client";

import { motion } from "framer-motion";
import { wedding } from "@/config/wedding";
import { Section } from "./section";
import { FallbackImage } from "./fallback-image";
import { CalendarCard } from "./calendar-card";

export function SaveTheDate() {
  return (
    <Section id="save-the-date">
      <h2 className="sr-only">{wedding.ui.saveTheDateTitle}</h2>
      <CalendarCard />
      <p className="mt-6 font-ruqaa text-2xl text-ink">{wedding.dateDisplayAr}</p>
      <p className="mt-1 text-lg text-muted">{wedding.timeDisplayAr}</p>

      <div
        className={`mx-auto mt-8 grid max-w-sm gap-3 ${
          wedding.photos.length > 1 ? "grid-cols-2" : "max-w-[280px] grid-cols-1"
        }`}
      >
        {wedding.photos.map((src, i) => (
          <motion.div
            key={src}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: i * 0.2 }}
            className="overflow-hidden rounded-t-full border border-gold/50 p-1.5"
          >
            <FallbackImage
              src={src}
              alt={wedding.ui.photoAlt}
              className="aspect-[3/4] w-full rounded-t-full"
            />
          </motion.div>
        ))}
      </div>

    </Section>
  );
}
