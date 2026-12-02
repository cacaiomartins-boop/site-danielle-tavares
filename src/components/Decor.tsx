// Poucos elementos decorativos, a pedido da Danielle: a marca (galho) e um enfeite discreto abaixo dos títulos.
// Os desenhos usam a cor do texto (currentColor); a cor e a transparência vêm das classes.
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

/** Galho com folhas (bem discreto, no fundo) */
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

/** Marca da Danielle: galho fino com folhas. `draw` faz as linhas se desenharem (abertura). */
export function LeafMark({ className = "", draw = false }: P & { draw?: boolean }) {
  const cls = draw ? "intro-line" : undefined;
  const common = { pathLength: 1, className: cls, ...line, strokeWidth: 1.5 };
  return (
    <svg viewBox="0 0 60 86" className={className} aria-hidden="true">
      <path d="M30 84 C 30 64, 31 40, 30 14" {...common} />
      <path d="M30 14 C 26 9, 26 4, 30 1 C 34 4, 34 9, 30 14 Z" {...common} />
      <path d="M30 64 C 38 56, 49 57, 55 49 C 46 44, 35 48, 30 64 Z" {...common} />
      <path d="M30 48 C 22 41, 11 42, 5 34 C 14 29, 25 33, 30 48 Z" {...common} />
      <path d="M30 32 C 37 25, 46 25, 51 18 C 43 14, 34 18, 30 32 Z" {...common} />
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
      className={`text-champagne ${center ? "mx-auto" : ""} ${className}`}
      aria-hidden="true"
    >
      <path d="M0 6 H28" {...line} />
      <circle cx="36" cy="6" r="3" {...line} />
      <path d="M44 6 H72" {...line} />
    </svg>
  );
}
