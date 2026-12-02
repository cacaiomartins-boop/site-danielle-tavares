import { useEffect, useState } from "react";
import { clinic, intro } from "../data/clinic";
import { IntroPlants, LeafMark } from "./Decor";

// Abertura no estilo do cartão com o logotipo: o galho se desenha, o nome e a frase aparecem e a cortina sobe.
// Dura ~2,8 s e toca a cada carregamento. Clique para pular.
export default function Intro() {
  const [on, setOn] = useState(() => document.documentElement.dataset.intro === "on");

  const finish = () => {
    setOn(false);
    delete document.documentElement.dataset.intro;
  };

  useEffect(() => {
    if (!on) return;
    const t = window.setTimeout(finish, 3400);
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
      <IntroPlants />
      <LeafMark draw className="h-20 w-14 text-champagne" />
      <p className="intro-name font-serif text-4xl font-medium md:text-6xl">{clinic.shortName}</p>
      <p className="intro-sub max-w-[32ch] text-xs font-medium uppercase tracking-[0.28em] text-champagne md:max-w-none md:text-sm">
        {intro.subtitle}
      </p>
      <span className="intro-rule mt-1" />
      <p className="intro-tagline max-w-[34ch] font-serif text-lg italic leading-snug text-marfim md:max-w-[44ch] md:text-2xl">
        {intro.tagline}
      </p>
    </div>
  );
}
