"use client";

import { motion } from "framer-motion";
import { MiniArch } from "./ornaments/arch";

type SectionProps = {
  id?: string;
  title?: string;
  eyebrow?: string;
  children: React.ReactNode;
  className?: string;
};

export function Section({ id, title, eyebrow, children, className = "" }: SectionProps) {
  return (
    <motion.section
      id={id}
      aria-labelledby={title && id ? `${id}-title` : undefined}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`px-6 py-14 text-center ${className}`}
    >
      {title && (
        <header className="mb-8 flex flex-col items-center gap-2">
          {eyebrow ? (
            <div dir="ltr" className="flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-gold" aria-hidden="true" />
              <span className="font-latin text-sm italic uppercase tracking-[0.3em] text-gold-text">{eyebrow}</span>
              <span className="h-px w-12 bg-gold" aria-hidden="true" />
            </div>
          ) : (
            <MiniArch className="h-6 w-12 text-gold" />
          )}
          <h2 id={id ? `${id}-title` : undefined} className="font-ruqaa text-3xl text-ink">
            {title}
          </h2>
        </header>
      )}
      {children}
    </motion.section>
  );
}
