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
export function Ornament({ className = "", center = false, tone = "text-champagne" }: P & { center?: boolean; tone?: string }) {
  return (
    <svg
      viewBox="0 0 72 12"
      width="72"
      height="12"
      className={`${tone} ${center ? "mx-auto" : ""} ${className}`}
      aria-hidden="true"
    >
      <path d="M0 6 H28" {...line} />
      <circle cx="36" cy="6" r="3" {...line} />
      <path d="M44 6 H72" {...line} />
    </svg>
  );
}

/** Plantas minimalistas da abertura: nascem dos cantos de baixo e se desenham junto com o nome. */
const introLeaves = [
  { x: 79, y: 262, a: -42, s: 0.9 },
  { x: 81, y: 228, a: 222, s: 0.85 },
  { x: 80, y: 194, a: -38, s: 0.8 },
  { x: 82, y: 160, a: 218, s: 0.75 },
  { x: 82, y: 128, a: -40, s: 0.65 },
  { x: 84, y: 98, a: 220, s: 0.55 },
  { x: 86, y: 68, a: -42, s: 0.45 },
];

function IntroPlantA({ className = "" }: P) {
  return (
    <svg viewBox="0 0 160 300" className={`intro-plant ${className}`} aria-hidden="true">
      <path d="M80 300 C 78 240, 92 180, 82 120 S 84 40, 90 8" pathLength={1} style={{ ["--pd" as string]: "0.1s" }} {...line} />
      {introLeaves.map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.a}) scale(${l.s})`}>
          <path
            d="M0 0 C 14 -15, 40 -15, 56 0 C 40 15, 14 15, 0 0 Z"
            pathLength={1}
            style={{ ["--pd" as string]: `${0.45 + i * 0.16}s` }}
            {...line}
          />
        </g>
      ))}
    </svg>
  );
}

const sprigs = [
  { d: "M70 300 C 66 230, 46 170, 30 110", leaves: [[62, 236], [52, 196], [42, 156], [34, 124]] },
  { d: "M78 300 C 80 220, 92 150, 100 70", leaves: [[80, 232], [86, 186], [92, 142], [98, 100]] },
  { d: "M88 300 C 96 240, 120 190, 142 150", leaves: [[96, 244], [108, 214], [122, 186], [136, 160]] },
];

function IntroPlantB({ className = "" }: P) {
  return (
    <svg viewBox="0 0 160 300" className={`intro-plant ${className}`} aria-hidden="true">
      {sprigs.map((sp, i) => (
        <g key={i}>
          <path d={sp.d} pathLength={1} style={{ ["--pd" as string]: `${0.2 + i * 0.2}s` }} {...line} />
          {sp.leaves.map(([x, y], j) => (
            <ellipse
              key={j}
              cx={x}
              cy={y}
              rx="7"
              ry="12"
              transform={`rotate(${j % 2 ? 35 : -35} ${x} ${y})`}
              pathLength={1}
              style={{ ["--pd" as string]: `${0.7 + i * 0.2 + j * 0.15}s` }}
              {...line}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function IntroPlants() {
  return (
    <>
      <IntroPlantA className="pointer-events-none absolute bottom-0 left-1 h-[27vh] max-h-[26rem] text-champagne md:left-[6vw] md:h-[64vh] md:max-h-[34rem]" />
      <IntroPlantB className="pointer-events-none absolute bottom-0 right-1 h-[23vh] max-h-[22rem] text-salvia md:right-[7vw] md:h-[58vh] md:max-h-[30rem]" />
    </>
  );
}
