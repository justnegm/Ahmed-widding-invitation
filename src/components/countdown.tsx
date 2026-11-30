"use client";

import { useEffect, useState } from "react";
import { wedding } from "@/config/wedding";
import { Section } from "./section";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

const target = new Date(wedding.dateISO).getTime();
const num = new Intl.NumberFormat("en-US", { minimumIntegerDigits: 2, useGrouping: false });

function partsFrom(ms: number): Parts {
  const s = Math.floor(ms / 1000);
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 };
}

export function Countdown() {
  // null until mounted → server HTML and first client render match (no hydration mismatch)
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setRemaining(target - Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const done = remaining !== null && remaining <= 0;
  const parts = remaining !== null && remaining > 0 ? partsFrom(remaining) : null;
  const labels = wedding.ui.countdownLabels;
  const units: (keyof Parts)[] = ["days", "hours", "minutes", "seconds"];

  return (
    <Section id="countdown" title={wedding.ui.countdownTitle} eyebrow="Countdown">
      {done ? (
        <p className="font-ruqaa text-3xl text-gold-text">{wedding.ui.countdownDone}</p>
      ) : (
        <div dir="ltr" className="mx-auto grid max-w-sm grid-cols-4 gap-2" role="timer" aria-live="off">
          {units.map((u) => (
            <div key={u} className="rounded-t-full border border-gold/50 bg-cream/70 px-1 pb-3 pt-5">
              <div className="font-latin text-4xl font-semibold tabular-nums text-ink">
                {parts ? num.format(parts[u]) : "--"}
              </div>
              <div className="latin-caps mt-1 text-[10px] !tracking-[0.15em] text-muted">{labels[u]}</div>
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}
