import { wedding } from "@/config/wedding";
import { Section } from "./section";

/** Quran verse written inside the lace frame image. */
export function Verse() {
  const { opening } = wedding;
  return (
    <Section id="verse" className="!px-3">
      <div
        className="relative mx-auto aspect-[1024/1536] w-full max-w-[440px] bg-contain bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${wedding.verseFrameImage})` }}
      >
        {/* inner panel of the frame ≈ 13%–87% wide, 13%–86% tall */}
        <blockquote className="absolute inset-x-[15%] top-[14%] bottom-[14%] flex flex-col items-center justify-center text-center">
          <p className="font-naskh text-xl font-bold text-ink sm:text-2xl">{opening.bismillah}</p>
          <p className="mt-2 font-naskh text-lg font-bold leading-[1.9] text-ink sm:text-xl">{opening.ar}</p>
          <div className="my-3 h-px w-14 bg-gold" aria-hidden="true" />
          <p dir="ltr" lang="en" className="font-latin text-[13px] italic leading-relaxed text-ink/85 sm:text-[15px]">
            &ldquo;{opening.en}&rdquo;
          </p>
          <footer className="mt-2 flex flex-col items-center gap-0.5">
            <span className="text-sm text-muted">{opening.ref}</span>
            <span dir="ltr" className="latin-caps text-[10px] text-gold-text">{opening.refEn}</span>
          </footer>
        </blockquote>
      </div>
    </Section>
  );
}
