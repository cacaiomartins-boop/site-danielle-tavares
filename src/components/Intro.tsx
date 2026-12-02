import { useEffect, useState } from "react";
import { clinic, intro } from "../data/clinic";
import { LeafMark } from "./Decor";

// Metade de uma folha grande (a outra metade é o espelho). Fechadas, as duas formam uma folha inteira.
function HalfLeaf({ flip = false, fill }: { flip?: boolean; fill: string }) {
  return (
    <svg viewBox="0 0 100 200" className="intro-leaf-svg h-full w-full" aria-hidden="true">
      <g transform={flip ? "matrix(-1 0 0 1 100 0)" : undefined}>
        <path d="M100 200 C -6 168 -6 40 100 0 Z" className={fill} />
        <g fill="none" strokeLinecap="round" strokeWidth="1.2" className="stroke-marfim">
          <path d="M100 170 Q 66 160 34 124" />
          <path d="M100 126 Q 62 114 28 78" />
          <path d="M100 84 Q 68 72 46 40" />
        </g>
      </g>
    </svg>
  );
}

// Abertura: duas folhas grandes fechadas no meio da tela se abrem para os lados e mostram o nome.
// Dura ~3,4 s e toca a cada carregamento. Clique para pular.
export default function Intro() {
  const [on, setOn] = useState(() => document.documentElement.dataset.intro === "on");

  const finish = () => {
    setOn(false);
    delete document.documentElement.dataset.intro;
  };

  useEffect(() => {
    if (!on) return;
    const t = window.setTimeout(finish, 4000);
    return () => window.clearTimeout(t);
  }, [on]);

  if (!on) return null;

  return (
    <div
      className="intro"
      aria-hidden="true"
      onClick={finish}
      onAnimationEnd={(e) => {
        if (e.animationName === "intro-out") finish();
      }}
    >
      <div className="intro-center flex flex-col items-center gap-3 text-center">
        <LeafMark draw className="h-20 w-14 text-petroleo" />
        <p className="intro-name font-serif text-4xl font-medium text-petroleo md:text-6xl">{clinic.shortName}</p>
        <p className="intro-sub max-w-[24ch] text-xs font-medium uppercase tracking-[0.26em] text-petroleo md:max-w-none md:text-sm">
          {intro.subtitle}
        </p>
        <span className="intro-rule mt-1" />
        <p className="intro-tagline max-w-[30ch] font-serif text-lg italic leading-snug text-petroleo md:max-w-[44ch] md:text-2xl">
          {intro.tagline}
        </p>
      </div>
      <div className="intro-leaf intro-leaf-l">
        <HalfLeaf fill="fill-salvia" />
      </div>
      <div className="intro-leaf intro-leaf-r">
        <HalfLeaf flip fill="fill-champagne" />
      </div>
    </div>
  );
}
