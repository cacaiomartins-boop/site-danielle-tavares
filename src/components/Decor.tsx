// Desenhos de traço fino usados atrás das seções. Todos usam a cor do texto (currentColor),
// então a cor e a transparência vêm das classes (ex.: text-clay-500/25).
const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

type P = { className?: string };

const leaves = [
  { x: 99, y: 262, a: -40, s: 1 },
  { x: 101, y: 236, a: 215, s: 0.9 },
  { x: 98, y: 204, a: -35, s: 1.05 },
  { x: 99, y: 172, a: 210, s: 0.95 },
  { x: 100, y: 140, a: -38, s: 0.9 },
  { x: 101, y: 108, a: 212, s: 0.8 },
  { x: 102, y: 76, a: -40, s: 0.7 },
  { x: 104, y: 46, a: 215, s: 0.6 },
];

/** Galho com folhas */
export function Branch({ className = "" }: P) {
  return (
    <svg viewBox="0 0 200 320" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <path d="M100 312 C 95 250, 108 190, 99 130 S 98 40, 106 6" {...line} />
      {leaves.map((l) => (
        <g key={`${l.x}-${l.y}`} transform={`translate(${l.x} ${l.y}) rotate(${l.a}) scale(${l.s})`}>
          <path d="M0 0 C 14 -15, 40 -15, 56 0 C 40 15, 14 15, 0 0 Z" {...line} />
          <path d="M4 0 L 46 0" {...line} strokeWidth={0.8} />
        </g>
      ))}
    </svg>
  );
}

/** Círculos concêntricos, como ondas na água */
export function Rings({ className = "" }: P) {
  return (
    <svg viewBox="0 0 400 400" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      {[36, 72, 108, 144, 180].map((r) => (
        <circle key={r} cx="200" cy="200" r={r} {...line} />
      ))}
      <circle cx="200" cy="200" r="196" {...line} strokeWidth={3} strokeDasharray="0.1 12" />
    </svg>
  );
}

/** Linhas onduladas, como a respiração */
export function Wave({ className = "" }: P) {
  return (
    <svg viewBox="0 0 400 120" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <path d="M0 30 C 50 0, 100 60, 150 30 S 250 0, 300 30 S 380 60, 400 38" {...line} />
      <path d="M0 58 C 50 28, 100 88, 150 58 S 250 28, 300 58 S 380 88, 400 66" {...line} />
      <path d="M0 86 C 50 56, 100 116, 150 86 S 250 56, 300 86 S 380 116, 400 94" {...line} />
    </svg>
  );
}

/** Arco pontilhado com um círculo pequeno */
export function Arc({ className = "" }: P) {
  return (
    <svg viewBox="0 0 300 300" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <path d="M20 280 A 260 260 0 0 1 280 20" {...line} strokeWidth={3} strokeDasharray="0.1 11" />
      <path d="M60 280 A 220 220 0 0 1 280 60" {...line} />
      <circle cx="280" cy="20" r="6" {...line} />
    </svg>
  );
}

/** Pequeno enfeite abaixo dos títulos */
export function Ornament({ className = "", center = false }: P & { center?: boolean }) {
  return (
    <svg
      viewBox="0 0 72 12"
      width="72"
      height="12"
      className={`text-clay-500 ${center ? "mx-auto" : ""} ${className}`}
      aria-hidden="true"
    >
      <path d="M0 6 H28" {...line} />
      <circle cx="36" cy="6" r="3" {...line} />
      <path d="M44 6 H72" {...line} />
    </svg>
  );
}
