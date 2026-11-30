import { wedding } from "@/config/wedding";
import { Section } from "./section";

export function Welcome() {
  const { welcome } = wedding;
  return (
    <Section id="welcome">
      <div dir="ltr" className="mb-5 flex items-center justify-center gap-4">
        <span className="h-px w-12 bg-gold" aria-hidden="true" />
        <span className="font-latin text-sm italic uppercase tracking-[0.3em] text-gold-text">{welcome.eyebrow}</span>
        <span className="h-px w-12 bg-gold" aria-hidden="true" />
      </div>

      <h2 className="mx-auto max-w-[260px] font-ruqaa text-5xl leading-[1.5] text-ink">{welcome.title}</h2>

      <div className="mx-auto mt-6 max-w-sm">
        {welcome.paragraphs.map((p, i) => (
          <div key={i}>
            {i > 0 && (
              <div className="my-5 flex items-center justify-center gap-3 text-gold" aria-hidden="true">
                <span className="h-px w-12 bg-gradient-to-l from-gold to-transparent" />
                <span className="text-sm">❦</span>
                <span className="h-px w-12 bg-gradient-to-r from-gold to-transparent" />
              </div>
            )}
            <p className="text-lg leading-loose text-ink/85">{p}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
