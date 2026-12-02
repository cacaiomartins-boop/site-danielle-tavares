// Elementos decorativos: a marca (galho), o enfeite abaixo dos títulos e os arcos (inspirados no formato de arco da referência).
// Os desenhos usam a cor do texto (currentColor); a cor vem das classes.
const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

type P = { className?: string };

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

/** Pequeno enfeite abaixo dos títulos: uma folha entre dois pontinhos */
export function Ornament({ className = "", center = false, tone = "text-champagne" }: P & { center?: boolean; tone?: string }) {
  return (
    <svg
      viewBox="0 0 84 20"
      width="84"
      height="20"
      className={`${tone} ${center ? "mx-auto" : ""} ${className}`}
      aria-hidden="true"
    >
      <circle cx="6" cy="10" r="1.8" {...line} />
      <path d="M16 10 H 28" {...line} />
      <path d="M32 10 C 36 2, 48 2, 52 10 C 48 18, 36 18, 32 10 Z" {...line} />
      <path d="M32 10 H 52" {...line} strokeWidth={0.8} />
      <path d="M56 10 H 68" {...line} />
      <circle cx="78" cy="10" r="1.8" {...line} />
    </svg>
  );
}

/** Arcos concêntricos em traço fino (formato de arco da referência) */
export function ArchLines({ className = "", rings = 4, draw = false, gap = 30 }: P & { rings?: number; draw?: boolean; gap?: number }) {
  const cls = draw ? "intro-line" : undefined;
  return (
    <svg viewBox="0 0 200 270" className={className} aria-hidden="true">
      {Array.from({ length: rings }, (_, i) => {
        const w = 188 - i * gap;
        const x = 100 - w / 2;
        const r = w / 2;
        return (
          <path
            key={i}
            d={`M${x} 268 V ${r + 4} A ${r} ${r} 0 0 1 ${x + w} ${r + 4} V 268`}
            pathLength={1}
            className={cls}
            style={draw ? ({ animationDelay: `${1.3 + i * 0.2}s` } as React.CSSProperties) : undefined}
            {...line}
            strokeWidth={1}
          />
        );
      })}
    </svg>
  );
}
