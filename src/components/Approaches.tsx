import { useState } from "react";
import { useLang } from "../i18n";
import { Ornament } from "./Decor";
import { GHOST_MARFIM, PAL_AREIA, Sprig, Tree } from "./Foliage";

// "Minha abordagem clínica": 4 seções (introdução, as quatro perspectivas, singularidade, para além do sofrimento).
// Cada uma cabe na altura da tela no computador.

function Intro() {
  const { approach } = useLang().c;
  return (
    <section id="abordagem" className="section bg-areia">
      <Tree seed={31} palette={PAL_AREIA} className="-left-10 bottom-0 hidden h-[17rem] w-[12.2rem] xl:block" />
      <div className="container-x relative grid items-start gap-7 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div>
          <h2 className="h2">{approach.title}</h2>
          <Ornament className="mt-4" tone="text-petroleo" />
          <p className="mt-4 font-serif text-2xl font-medium italic leading-snug text-petroleo">{approach.subtitle}</p>
          <p className="mt-8 max-w-[22ch] font-serif text-[1.85rem] font-normal leading-[1.3] text-petroleo md:mt-10 md:text-[2.2rem]">
            {approach.quote}
          </p>
        </div>
        <div>
          <div className="prose-d md:!text-[1.14rem] [&>p]:!mb-5">
            {approach.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-5 font-serif text-xl font-medium italic text-petroleo">{approach.closing}</p>
        </div>
      </div>
    </section>
  );
}

// Uma imagem por abordagem, na mesma ordem das abas
const PERSPECTIVE_IMAGES = [
  { src: "/img/abordagem-psicanalise.webp" },
  { src: "/img/abordagem-bioenergetica.webp" },
  { src: "/img/abordagem-biossintese.webp" },
  { src: "/img/abordagem-somatica.webp" },
];

function Perspectives() {
  const { approach, ui } = useLang().c;
  const [tab, setTab] = useState(0);
  const current = approach.perspectives[tab];

  return (
    <section id="perspectivas" className="section">
      <div className="container-x relative">
        <div role="tablist" aria-label={ui.tabsApproaches} className="flex flex-wrap gap-3">
          {approach.perspectives.map((p, i) => (
            <button
              key={p.name}
              type="button"
              role="tab"
              id={`aba-abordagem-${i}`}
              aria-selected={i === tab}
              aria-controls="painel-abordagem"
              onClick={() => setTab(i)}
              className={`${i === tab ? "btn-primary" : "btn-ghost"} !py-2.5`}
            >
              {p.name.split(" — ")[0]}
            </button>
          ))}
        </div>

        <div
          id="painel-abordagem"
          role="tabpanel"
          aria-labelledby={`aba-abordagem-${tab}`}
          className="mt-7 grid items-start gap-7 md:mt-9 md:grid-cols-[0.8fr_1.2fr] md:gap-14"
        >
          <div>
            <h3 className="font-serif text-3xl font-medium text-petroleo md:text-[2.4rem]">{current.name}</h3>
            <Ornament className="mt-3" />
            {/* Imagem de cada abordagem, retangular (formato que ela preferiu em 04/12/2026) */}
            <img
              key={tab}
              src={PERSPECTIVE_IMAGES[tab].src}
              alt=""
              className="mt-6 aspect-[3/2] w-full rounded-2xl object-cover"
              width={1536}
              height={1024}
              loading="lazy"
            />
          </div>
          <div className="prose-d md:pt-3">
            {current.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Uniqueness() {
  const { uniqueness } = useLang().c;
  return (
    <section id="singularidade" className="section bg-areia">
      <Sprig seed={12} palette={PAL_AREIA} className="-right-2 bottom-0 hidden h-[15rem] w-[10rem] xl:block" />
      <div className="container-x relative grid items-center gap-7 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <div>
          <h2 className="h2">{uniqueness.title}</h2>
          <Ornament className="mt-4" tone="text-petroleo" />
        </div>
        <div className="prose-d">
          {uniqueness.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

function Beyond() {
  const { beyond } = useLang().c;
  return (
    <section id="vitalidade" className="section">
      <Tree seed={17} palette={GHOST_MARFIM} stem="stroke-areia" className="-right-10 bottom-0 hidden h-[24rem] w-[17rem] md:block" />
      <div className="container-x relative">
        <h2 className="h2 max-w-[24ch] md:!text-[2.6rem]">{beyond.title}</h2>
        <Ornament className="mt-4" />

        <div className="prose-d mt-7 md:mt-9 md:columns-2 md:gap-x-12 [&>p]:break-inside-avoid-column">
          {beyond.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="font-serif text-[1.25rem] font-medium italic leading-snug">{beyond.highlight}</p>
        </div>
      </div>
    </section>
  );
}

export default function Approaches() {
  return (
    <>
      <Intro />
      <Perspectives />
      <Uniqueness />
      <Beyond />
    </>
  );
}
