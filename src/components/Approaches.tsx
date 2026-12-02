import { useState } from "react";
import { approach, beyond, uniqueness } from "../data/clinic";
import { Ornament } from "./Decor";

// "Minha abordagem clínica": 4 seções (introdução, as quatro perspectivas, singularidade, para além do sofrimento).
// Cada uma cabe na altura da tela no computador.

function Intro() {
  return (
    <section id="abordagem" className="section bg-petroleo text-marfim">
      <div className="container-x relative grid items-center gap-7 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div>
          <h2 className="h2 !text-marfim">{approach.title}</h2>
          <Ornament className="mt-4" />
          <p className="mt-4 font-serif text-2xl font-medium italic leading-snug text-champagne">{approach.subtitle}</p>
        </div>
        <div>
          <div className="prose-d !text-marfim/80">
            {approach.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-5 font-serif text-xl font-medium italic text-champagne">{approach.closing}</p>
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
    <section id="singularidade" className="section bg-areia/50">
      <div className="container-x relative grid items-center gap-7 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <div>
          <h2 className="h2">{uniqueness.title}</h2>
          <Ornament className="mt-4" />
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
      <div className="container-x relative">
        <h2 className="h2 max-w-[24ch] md:!text-[2.6rem]">{beyond.title}</h2>
        <Ornament className="mt-4" />

        <div className="mt-7 grid gap-7 md:mt-9 md:grid-cols-[1.35fr_0.65fr] md:gap-12">
          <div className="prose-d md:columns-2 md:gap-x-10 [&>p]:break-inside-avoid-column">
            {beyond.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {/* Último parágrafo em destaque, como ela pediu */}
          <figure className="self-start rounded-[1.5rem] bg-petroleo px-7 py-8 text-marfim">
            <span className="block font-serif text-[3.5rem] leading-none text-champagne" aria-hidden="true">
              “
            </span>
            <blockquote className="-mt-2 font-serif text-[1.45rem] font-medium italic leading-snug">
              {beyond.highlight}
            </blockquote>
          </figure>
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
