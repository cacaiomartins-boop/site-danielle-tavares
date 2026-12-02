import { useState } from "react";
import { approach, beyond, uniqueness } from "../data/clinic";
import { ArchLines, Ornament } from "./Decor";
import { GHOST_MARFIM, PAL_AREIA, Sprig, Tree } from "./Foliage";

// "Minha abordagem clínica": 4 seções (introdução, as quatro perspectivas, singularidade, para além do sofrimento).
// Cada uma cabe na altura da tela no computador.

function Intro() {
  return (
    <section id="abordagem" className="section bg-areia">
      <Tree seed={31} palette={PAL_AREIA} className="-left-10 bottom-0 hidden h-[17rem] w-[12.2rem] xl:block" />
      <div className="container-x relative grid items-center gap-7 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div>
          <h2 className="h2">{approach.title}</h2>
          <Ornament className="mt-4" tone="text-petroleo" />
          <p className="mt-4 font-serif text-2xl font-medium italic leading-snug text-petroleo">{approach.subtitle}</p>
        </div>
        <div>
          <div className="prose-d">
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

function Perspectives() {
  const [tab, setTab] = useState(0);
  const current = approach.perspectives[tab];

  return (
    <section id="perspectivas" className="section">
      <ArchLines rings={5} className="pointer-events-none absolute -right-12 top-4 hidden h-[28rem] w-[20rem] text-areia md:block" />
      <div className="container-x relative">
        <div role="tablist" aria-label="Abordagens" className="flex flex-wrap gap-3">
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

        <div id="painel-abordagem" role="tabpanel" aria-labelledby={`aba-abordagem-${tab}`} className="mt-7 md:mt-9">
          <h3 className="font-serif text-3xl font-medium text-petroleo md:text-[2.4rem]">{current.name}</h3>
          <Ornament className="mt-3" />
          <div className="prose-d mt-6 md:columns-2 md:gap-x-12 [&>p]:break-inside-avoid-column">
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
  return (
    <section id="singularidade" className="section bg-areia">
      <ArchLines rings={5} className="pointer-events-none absolute -left-[7.5rem] -bottom-4 hidden h-[28rem] w-[20rem] text-marfim md:block" />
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
