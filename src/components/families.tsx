import { Heart } from "lucide-react";
import { wedding } from "@/config/wedding";
import { Section } from "./section";

export function Families() {
  const { families, ui } = wedding;
  const parents = [
    { label: ui.groomFatherLabel, name: families.groomFather },
    { label: ui.brideFatherLabel, name: families.brideFather },
  ];

  return (
    <Section id="families">
      <h2 className="font-naskh text-3xl font-bold text-ink">{families.title}</h2>
      <p className="mt-3 font-naskh text-lg font-bold italic text-gold-text">{families.subtitle}</p>

      {/* heart medallion with two branches reaching down to the cards */}
      <div className="relative mx-auto mt-8 h-28 w-48" aria-hidden="true">
        <svg viewBox="0 0 192 112" fill="none" className="absolute inset-0 h-full w-full text-gold">
          <path d="M70 44 C40 56 14 74 12 112" stroke="currentColor" strokeWidth="1" />
          <path d="M122 44 C152 56 178 74 180 112" stroke="currentColor" strokeWidth="1" />
          <circle cx="42" cy="64" r="2.5" fill="currentColor" />
          <circle cx="150" cy="64" r="2.5" fill="currentColor" />
        </svg>
        <div className="absolute left-1/2 top-0 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border border-gold/60 bg-[#FFFBF4]">
          <Heart className="h-5 w-5 fill-gold-dark text-gold-dark" />
        </div>
      </div>

      <div className="mx-auto mt-2 grid max-w-md grid-cols-2 gap-3">
        {parents.map((p) => (
          <div
            key={p.label}
            className="rounded-[1.25rem] border border-gold/40 bg-[#FFFBF4] px-3 py-7 shadow-[0_14px_30px_-16px_rgba(140,109,60,0.4)]"
          >
            <p className="text-sm text-gold-text">{p.label}</p>
            <p className="mt-3 font-naskh text-xl font-bold text-ink">{p.name}</p>
          </div>
        ))}
      </div>

      <p className="mx-auto mt-8 max-w-sm text-base leading-loose text-ink/80">{families.note}</p>
    </Section>
  );
}
