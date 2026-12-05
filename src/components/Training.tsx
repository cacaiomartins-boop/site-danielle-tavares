import { useState } from "react";
import type { TimelineItem } from "../data/clinic";
import { useLang } from "../i18n";
import { GlobeIcon } from "./Icons";

// Currículo em formato editorial: datas em bronze discreto, nomes das formações em verde-petróleo, letras maiores
// (pedido dela em 04/12/2026).
function Items({ items }: { items: TimelineItem[] }) {
  return (
    <ul className="grid gap-x-10 md:grid-cols-2">
      {items.map((i) => (
        <li key={i.title + (i.years ?? "")} className="border-t border-petroleo/20 py-4 leading-snug">
          {i.years && (
            <p className="text-[1.05rem] font-medium tracking-wider text-[#7A5F2F]">{i.years}</p>
          )}
          <p className="font-serif text-[1.4rem] font-medium leading-snug text-petroleo">{i.title}</p>
          {i.where && <p className="mt-1 text-[1.05rem] text-petroleo-escuro">{i.where}</p>}
          {i.note && <p className="text-[1.05rem] text-petroleo-escuro">{i.note}</p>}
        </li>
      ))}
    </ul>
  );
}

export default function Training() {
  const { training, ui } = useLang().c;
  const [tab, setTab] = useState(0);

  return (
    <section id="formacao" className="section bg-areia-clara">
      <div className="container-x relative grid items-start gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
        <div>
          <h2 className="h2 md:!text-[2.6rem]">{training.title}</h2>
          <div className="prose-d mt-6 !text-[1.1rem] text-petroleo-escuro">
            {training.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div>
          {/* Três destaques, em composição tipográfica */}
          <div className="grid gap-5 rounded-2xl bg-marfim px-6 py-7 md:grid-cols-3 md:gap-4 md:py-8">
            {training.highlights.map((h) => (
              <div key={h.label} className="flex items-center gap-5 text-left md:flex-col md:gap-3 md:text-center">
                <div className="flex h-[3.6rem] w-[4.5rem] shrink-0 items-center justify-center text-petroleo md:w-auto">
                  {h.value === "globe" ? (
                    <GlobeIcon size="3.1rem" aria-hidden="true" />
                  ) : (
                    <span className="font-serif text-[3.6rem] font-medium leading-none">{h.value}</span>
                  )}
                </div>
                <p className="text-[1.05rem] leading-snug text-petroleo-escuro md:max-w-[12rem] md:text-[1.1rem]">
                  {h.label}
                </p>
              </div>
            ))}
          </div>

          <div role="tablist" aria-label={ui.tabsTraining} className="mt-6 flex flex-wrap gap-2.5">
            {training.categories.map((cat, i) => (
              <button
                key={cat.label}
                type="button"
                role="tab"
                id={`aba-formacao-${i}`}
                aria-selected={i === tab}
                aria-controls="painel-formacao"
                onClick={() => setTab(i)}
                className={`rounded-full border px-5 py-2.5 text-left text-[1.02rem] font-medium leading-snug transition-colors duration-150 ${
                  i === tab
                    ? "border-petroleo bg-petroleo text-marfim"
                    : "border-salvia text-petroleo hover:bg-petroleo hover:text-marfim"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div id="painel-formacao" role="tabpanel" aria-labelledby={`aba-formacao-${tab}`} className="mt-4">
            <Items items={training.categories[tab].items} />
          </div>
        </div>
      </div>
    </section>
  );
}
