import { useMemo, type CSSProperties } from "react";

// Folhagem desenhada por código: galhos com folhas, árvores minimalistas e as "cortinas" da abertura.
// Tudo usa só as 5 cores da paleta (as classes abaixo são escritas por extenso para o Tailwind enxergar).

const LEAF = "M0 0 C 14 -15, 40 -15, 56 0 C 40 15, 14 15, 0 0 Z";
const VEIN = "M5 0 L 48 0";

export type Swatch = { fill: string; vein: string };

const S = {
  salvia: { fill: "fill-salvia", vein: "stroke-marfim" },
  champagne: { fill: "fill-champagne", vein: "stroke-marfim" },
  areia: { fill: "fill-areia", vein: "stroke-champagne" },
  marfim: { fill: "fill-marfim", vein: "stroke-areia" },
  petroleo: { fill: "fill-petroleo", vein: "stroke-salvia" },
};

/** Cores completas para fundos marfim */
export const PAL_MARFIM: Swatch[] = [S.salvia, S.salvia, S.champagne, S.champagne, S.areia, S.areia, S.salvia];
/** Cores completas para fundos areia */
export const PAL_AREIA: Swatch[] = [S.salvia, S.salvia, S.champagne, S.champagne, S.marfim, S.marfim, S.salvia];
/** Só um tom um pouco mais escuro que o fundo: serve para ficar atrás de textos */
export const GHOST_MARFIM: Swatch[] = [S.areia];
export const GHOST_AREIA: Swatch[] = [S.marfim];
type Leaf = { x: number; y: number; a: number; s: number; c: number };
// Cada item é um galho (ou o tronco): um traço com as folhas dele. Na abertura cada galho cresce a partir da base.
type Item = { d: string; w: number; delay: number; ox: number; oy: number; trunk: boolean; leaves: Leaf[] };
export type Art = { items: Item[] };

const f = (n: number) => Math.round(n * 10) / 10;

// Gerador de números "aleatórios" fixos (sempre o mesmo desenho para a mesma semente)
function mulberry(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type SprigOpts = {
  x: number;
  y: number;
  ang: number; // graus; 0 = direita, -90 = para cima, 90 = para baixo
  len: number;
  bend: number;
  n: number;
  size: number;
  delay: number;
  w?: number;
};

function sprig(art: Art, r: () => number, nc: number, o: SprigOpts) {
  const a = (o.ang * Math.PI) / 180;
  const x1 = o.x + Math.cos(a) * o.len;
  const y1 = o.y + Math.sin(a) * o.len;
  const cx = (o.x + x1) / 2 - Math.sin(a) * o.bend;
  const cy = (o.y + y1) / 2 + Math.cos(a) * o.bend;
  const leaves: Leaf[] = [];

  for (let i = 0; i < o.n; i++) {
    const t = o.n === 1 ? 1 : 0.2 + 0.8 * (i / (o.n - 1));
    const px = (1 - t) * (1 - t) * o.x + 2 * (1 - t) * t * cx + t * t * x1;
    const py = (1 - t) * (1 - t) * o.y + 2 * (1 - t) * t * cy + t * t * y1;
    const tx = 2 * (1 - t) * (cx - o.x) + 2 * t * (x1 - cx);
    const ty = 2 * (1 - t) * (cy - o.y) + 2 * t * (y1 - cy);
    const tang = (Math.atan2(ty, tx) * 180) / Math.PI;
    const last = i === o.n - 1;
    const side = i % 2 ? 1 : -1;
    leaves.push({
      x: px,
      y: py,
      a: last ? tang : tang + side * (44 + r() * 16),
      s: o.size * (1 - 0.42 * t) * (0.88 + r() * 0.26),
      c: Math.floor(r() * nc),
    });
  }
  art.items.push({
    d: `M${f(o.x)} ${f(o.y)} Q ${f(cx)} ${f(cy)} ${f(x1)} ${f(y1)}`,
    w: o.w ?? 1.5,
    delay: o.delay,
    ox: o.x,
    oy: o.y,
    trunk: false,
    leaves,
  });
}

type TreeOpts = {
  x: number;
  base: number;
  h: number;
  lean: number;
  delay: number;
  size: number;
  branches: number;
  trunkW: number;
};

function tree(art: Art, r: () => number, nc: number, o: TreeOpts) {
  const x1 = o.x + o.lean;
  const y1 = o.base - o.h;
  const cx = o.x - o.lean * 0.4;
  const cy = o.base - o.h * 0.55;
  art.items.push({
    d: `M${f(o.x)} ${f(o.base)} Q ${f(cx)} ${f(cy)} ${f(x1)} ${f(y1)}`,
    w: o.trunkW,
    delay: o.delay,
    ox: o.x,
    oy: o.base,
    trunk: true,
    leaves: [],
  });

  for (let k = 0; k < o.branches; k++) {
    const t = 0.26 + 0.62 * (k / Math.max(1, o.branches - 1));
    const bx = (1 - t) * (1 - t) * o.x + 2 * (1 - t) * t * cx + t * t * x1;
    const by = (1 - t) * (1 - t) * o.base + 2 * (1 - t) * t * cy + t * t * y1;
    const side = k % 2 ? 1 : -1;
    const deg = -90 + side * (34 + r() * 26);
    const len = o.h * (0.36 - 0.2 * t) * (0.86 + r() * 0.3);
    const a = (deg * Math.PI) / 180;
    sprig(art, r, nc, {
      x: bx,
      y: by,
      ang: deg,
      len,
      bend: -Math.sign(Math.cos(a)) * len * 0.16,
      n: Math.max(4, Math.round(len / 17)),
      size: o.size,
      delay: o.delay + 0.35 + t * 0.55,
      w: 1.4,
    });
  }
  // copa: galho final continuando o tronco
  sprig(art, r, nc, {
    x: x1,
    y: y1,
    ang: -90 + o.lean * 0.3,
    len: o.h * 0.2,
    bend: o.lean * 0.3,
    n: 6,
    size: o.size,
    delay: o.delay + 1,
    w: 1.4,
  });
}

/* ---------- desenhos prontos ---------- */

function buildTree(seed: number, nc: number): Art {
  const r = mulberry(seed);
  const art: Art = { items: [] };
  tree(art, r, nc, { x: 150, base: 414, h: 330, lean: 14, delay: 0, size: 0.62, branches: 7, trunkW: 2.4 });
  return art;
}

function buildSprig(seed: number, nc: number): Art {
  const r = mulberry(seed);
  const art: Art = { items: [] };
  sprig(art, r, nc, { x: 100, y: 296, ang: -92, len: 262, bend: 26, n: 10, size: 0.72, delay: 0, w: 1.6 });
  sprig(art, r, nc, { x: 98, y: 214, ang: -142, len: 78, bend: -14, n: 5, size: 0.62, delay: 0.3 });
  sprig(art, r, nc, { x: 101, y: 158, ang: -38, len: 74, bend: 14, n: 5, size: 0.58, delay: 0.4 });
  return art;
}

/* ---------- desenho na tela ---------- */

type FoliageProps = {
  art: Art;
  palette: Swatch[];
  stem?: string;
  viewBox: string;
  className?: string;
  animate?: boolean;
};

export function Foliage({ art, palette, stem = "stroke-petroleo", viewBox, className, animate = false }: FoliageProps) {
  return (
    <svg viewBox={viewBox} className={className} aria-hidden="true">
      {art.items.map((it, i) => {
        const inner = (
          <>
            <path
              d={it.d}
              pathLength={1}
              fill="none"
              strokeWidth={it.w}
              strokeLinecap="round"
              className={`${stem} ${animate && it.trunk ? "f-stem" : ""}`}
              style={animate && it.trunk ? ({ ["--sd"]: `${f(it.delay)}s` } as CSSProperties) : undefined}
            />
            {it.leaves.map((l, j) => {
              const sw = palette[l.c % palette.length];
              return (
                <g key={j} transform={`translate(${f(l.x)} ${f(l.y)}) rotate(${f(l.a)}) scale(${Math.round(l.s * 100) / 100})`}>
                  <path d={LEAF} className={sw.fill} />
                  <path d={VEIN} className={sw.vein} fill="none" strokeWidth={1.6} strokeLinecap="round" />
                </g>
              );
            })}
          </>
        );
        if (!animate || it.trunk) return <g key={i}>{inner}</g>;
        return (
          <g
            key={i}
            className="f-grow"
            style={{ ["--gd"]: `${f(it.delay)}s`, transformOrigin: `${f(it.ox)}px ${f(it.oy)}px` } as CSSProperties}
          >
            {inner}
          </g>
        );
      })}
    </svg>
  );
}

type DecoProps = { className?: string; seed?: number; palette?: Swatch[]; stem?: string; sway?: boolean };

/** Árvore minimalista (decoração) */
export function Tree({ className = "", seed = 3, palette = PAL_MARFIM, stem = "stroke-petroleo", sway = true }: DecoProps) {
  const art = useMemo(() => buildTree(seed, palette.length), [seed, palette.length]);
  return (
    <Foliage
      art={art}
      palette={palette}
      stem={stem}
      viewBox="0 0 300 420"
      className={`pointer-events-none absolute ${sway ? "sway" : ""} ${className}`}
    />
  );
}

/** Galho com folhas (decoração) */
export function Sprig({ className = "", seed = 5, palette = PAL_MARFIM, stem = "stroke-petroleo", sway = true }: DecoProps) {
  const art = useMemo(() => buildSprig(seed, palette.length), [seed, palette.length]);
  return (
    <Foliage
      art={art}
      palette={palette}
      stem={stem}
      viewBox="0 0 200 300"
      className={`pointer-events-none absolute ${sway ? "sway" : ""} ${className}`}
    />
  );
}
