import { useEffect, useState } from "react";
import { clinic } from "../data/clinic";

// Abertura curta: o galho se desenha, o nome aparece e a cortina sobe. Clique para pular.
export default function Intro() {
  const [on, setOn] = useState(() => document.documentElement.dataset.intro === "on");

  const finish = () => {
    setOn(false);
    delete document.documentElement.dataset.intro;
  };

  useEffect(() => {
    if (!on) return;
    const t = window.setTimeout(finish, 2600);
    return () => window.clearTimeout(t);
  }, [on]);

  if (!on) return null;

  return (
    <div
      className="intro"
      aria-hidden="true"
      onClick={finish}
      onAnimationEnd={(e) => {
        if (e.animationName === "intro-out" || e.animationName === "fade-out") finish();
      }}
    >
      <svg viewBox="0 0 60 84" width="52" height="73" className="text-clay-400" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path className="intro-line" pathLength={1} d="M30 80 C 28 58, 33 36, 30 6" />
        <path className="intro-line" pathLength={1} d="M30 62 C 40 56, 50 58, 55 50 C 46 46, 36 50, 30 62 Z" />
        <path className="intro-line" pathLength={1} d="M30 44 C 20 38, 10 40, 5 32 C 14 28, 24 32, 30 44 Z" />
        <path className="intro-line" pathLength={1} d="M31 26 C 40 21, 48 22, 52 15 C 44 12, 35 15, 31 26 Z" />
      </svg>
      <p className="intro-name font-serif text-4xl font-semibold md:text-5xl">{clinic.shortName}</p>
      <p className="intro-sub text-sm font-bold uppercase tracking-[0.2em] text-clay-400">{clinic.title}</p>
    </div>
  );
}
