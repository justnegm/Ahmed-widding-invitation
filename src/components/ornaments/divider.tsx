type DividerProps = { className?: string };

/** Original gold divider: tapered lines meeting a small diamond with two dots. */
export function Divider({ className }: DividerProps) {
  return (
    <svg viewBox="0 0 240 20" fill="none" aria-hidden="true" className={className}>
      <path d="M8 10 H96" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M144 10 H232" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <circle cx="104" cy="10" r="1.8" fill="currentColor" />
      <circle cx="136" cy="10" r="1.8" fill="currentColor" />
      <path d="M120 2 L128 10 L120 18 L112 10 Z" stroke="currentColor" strokeWidth="1" />
      <path d="M120 6.5 L123.5 10 L120 13.5 L116.5 10 Z" fill="currentColor" />
    </svg>
  );
}
