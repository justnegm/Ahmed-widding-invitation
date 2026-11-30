/**
 * Small orange leaves drifting down the screen. Pure CSS (no JS), fixed values
 * so server and client render identically. Hidden for prefers-reduced-motion.
 */
const LEAVES = [
  { left: 6, size: 12, dur: 14, delay: 0, sway: 3.2, color: "#E3A272" },
  { left: 18, size: 9, dur: 18, delay: 5, sway: 4.1, color: "#EDB98F" },
  { left: 31, size: 14, dur: 16, delay: 9, sway: 3.6, color: "#D98C5F" },
  { left: 44, size: 8, dur: 20, delay: 2, sway: 4.6, color: "#EDB98F" },
  { left: 57, size: 11, dur: 15, delay: 11, sway: 3.0, color: "#E3A272" },
  { left: 68, size: 13, dur: 19, delay: 6, sway: 4.4, color: "#D98C5F" },
  { left: 79, size: 9, dur: 17, delay: 13, sway: 3.4, color: "#EDB98F" },
  { left: 90, size: 12, dur: 21, delay: 3, sway: 4.0, color: "#E3A272" },
];

const BIRDS = [
  { top: 12, size: 26, dur: 26, delay: 1, flap: 0.9 },
  { top: 17, size: 18, dur: 30, delay: 3.5, flap: 0.75 },
  { top: 38, size: 22, dur: 34, delay: 12, flap: 1 },
  { top: 64, size: 16, dur: 29, delay: 19, flap: 0.8 },
];

export function FallingLeaves() {
  return (
    <div aria-hidden="true" className="leaves pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {LEAVES.map((l, i) => (
        <span
          key={i}
          className="leaf"
          style={
            {
              left: `${l.left}%`,
              width: l.size,
              height: l.size * 1.5,
              animationDuration: `${l.dur}s, ${l.sway}s`,
              animationDelay: `${l.delay}s, 0s`,
              "--leaf": l.color,
            } as React.CSSProperties
          }
        />
      ))}
      {BIRDS.map((b, i) => (
        <span
          key={`b${i}`}
          className="bird"
          style={{ top: `${b.top}%`, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s` }}
        >
          <svg
            viewBox="0 0 40 16"
            width={b.size}
            height={b.size * 0.4}
            fill="none"
            className="bird-wings"
            style={{ animationDuration: `${b.flap}s` }}
          >
            <path
              d="M2 9 C8 3 14 3 20 10 C26 3 32 3 38 9"
              stroke="#8C6D3C"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}
