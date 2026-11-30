type ArchProps = { className?: string };

/** Original gold line-art arch: a double-lined rounded arch with a small eight-point star at the apex. */
export function Arch({ className }: ArchProps) {
  return (
    <svg viewBox="0 0 300 420" fill="none" aria-hidden="true" className={className} preserveAspectRatio="none">
      <g stroke="currentColor" strokeLinecap="round" vectorEffect="non-scaling-stroke">
        {/* outer arch */}
        <path d="M10 418 V160 C10 78 72 22 150 14 C228 22 290 78 290 160 V418" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
        {/* inner arch */}
        <path d="M24 418 V164 C24 92 80 42 150 34 C220 42 276 92 276 164 V418" strokeWidth="0.8" opacity="0.7" vectorEffect="non-scaling-stroke" />
        {/* shoulder ticks */}
        <path d="M10 196 H24 M276 196 H290" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </g>
      {/* apex star */}
      <g fill="currentColor" transform="translate(150 14)">
        <path d="M0 -10 L2.4 -2.4 L10 0 L2.4 2.4 L0 10 L-2.4 2.4 L-10 0 L-2.4 -2.4 Z" />
      </g>
      <circle cx="17" cy="196" r="2.2" fill="currentColor" />
      <circle cx="283" cy="196" r="2.2" fill="currentColor" />
    </svg>
  );
}

/** Small arch used above section headings. */
export function MiniArch({ className }: ArchProps) {
  return (
    <svg viewBox="0 0 80 40" fill="none" aria-hidden="true" className={className}>
      <path d="M6 38 V26 C6 14 22 6 40 4 C58 6 74 14 74 26 V38" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M40 0 L41.6 3.4 L45 5 L41.6 6.6 L40 10 L38.4 6.6 L35 5 L38.4 3.4 Z" fill="currentColor" transform="translate(0 -1) scale(1)" />
    </svg>
  );
}
