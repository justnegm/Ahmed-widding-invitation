import { Heart } from "lucide-react";
import { wedding } from "@/config/wedding";

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const MONTHS = [
  "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
  "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER",
];

/** Month calendar with the wedding day circled. Built from dateISO (local Cairo date). */
export function CalendarCard() {
  // Read Y-M-D straight from the ISO string so the day never shifts with the viewer's timezone.
  const [y, m, d] = wedding.dateISO.slice(0, 10).split("-").map(Number);
  const firstWeekday = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const cells: (number | null)[] = [
    ...Array<null>(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div dir="ltr" className="mx-auto w-full max-w-[360px]">
      <div className="mb-6 flex items-center justify-center gap-4">
        <span className="h-px w-12 bg-gold" aria-hidden="true" />
        <span className="font-latin text-sm italic uppercase tracking-[0.3em] text-gold-text">Save the date</span>
        <span className="h-px w-12 bg-gold" aria-hidden="true" />
      </div>

      <div className="rounded-2xl border border-gold/30 bg-gradient-to-b from-[#FCF8F1] to-[#F5ECDD] px-4 pb-5 pt-5 shadow-[0_18px_40px_-18px_rgba(140,109,60,0.45)]">
        <div className="text-center text-gold" aria-hidden="true">❦ &nbsp; ❧</div>
        <p className="mt-2 text-center font-latin text-2xl font-semibold italic tracking-[0.18em] text-ink">
          {MONTHS[m - 1]} {y}
        </p>

        <div className="mt-4 grid grid-cols-7 text-center" role="presentation">
          {WEEKDAYS.map((w) => (
            <span key={w} className="pb-2 font-latin text-[11px] italic tracking-wider text-muted">{w}</span>
          ))}
          {cells.map((day, i) => {
            const isDay = day === d;
            return (
              <span key={i} className="flex h-11 items-center justify-center">
                {day && (
                  <span
                    aria-current={isDay ? "date" : undefined}
                    className={
                      isDay
                        ? "flex h-9 w-9 items-center justify-center rounded-lg border-2 border-gold font-latin text-lg font-bold text-gold-dark shadow-[0_0_0_4px_rgba(184,149,90,0.12)]"
                        : "font-latin text-lg text-ink/85"
                    }
                  >
                    {day}
                  </span>
                )}
              </span>
            );
          })}
        </div>

        <div className="mt-2 flex items-center justify-center gap-4 text-gold" aria-hidden="true">
          <span>❦</span>
          <Heart className="h-4 w-4 fill-[#C98B86] text-[#C98B86]" />
          <span>❧</span>
        </div>
      </div>
    </div>
  );
}
