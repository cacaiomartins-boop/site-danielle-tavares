import { useState } from "react";
import { training, type TimelineItem } from "../data/clinic";
import { Ornament, Wave } from "./Decor";

function Items({ items }: { items: TimelineItem[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <li key={i.title + (i.years ?? "")} className="relative border-l-2 border-clay-400/50 pl-5 leading-relaxed">
          {i.years && <p className="text-sm font-bold uppercase tracking-wide text-clay-600">{i.years}</p>}
          <p className="text-base font-bold text-forest-800">{i.title}</p>
          {i.where && <p className="text-base text-ink/75">{i.where}</p>}
          {i.note && <p className="text-base text-ink/75">{i.note}</p>}
        </li>
      ))}
    </ul>
  );
}

export default function Training() {
  const [tab, setTab] = useState(0);

  return (
    <section id="formacao" className="section">
      <Wave className="-right-12 -top-6 h-[9.375rem] w-[32.5rem] rotate-180 text-forest-800/10" />

      <div className="container-x relative">
        <h2 className="h2">{training.title}</h2>
        <Ornament className="mt-4" />

        <div role="tablist" aria-label="Currículo" className="mt-6 flex flex-wrap gap-3">
          {training.tabs.map((label, i) => (
            <button
              key={label}
              type="button"
              role="tab"
              id={`aba-formacao-${i}`}
              aria-selected={i === tab}
              aria-controls="painel-formacao"
              onClick={() => setTab(i)}
              className={`${i === tab ? "btn-primary" : "btn-ghost"} !py-2.5`}
            >
              {label}
            </button>
          ))}
        </div>

        <div id="painel-formacao" role="tabpanel" aria-labelledby={`aba-formacao-${tab}`} className="mt-8">
          {tab === 0 && <Items items={training.education} />}
          {tab === 1 && <Items items={training.career} />}
          {tab === 2 && (
            <div className="grid gap-x-12 gap-y-6 md:grid-cols-2">
              <ul className="space-y-3">
                {training.previous.map((p) => (
                  <li key={p.title + p.where} className="border-l-2 border-clay-400/50 pl-5 text-base leading-relaxed">
                    <span className="font-bold text-forest-800">{p.title}</span>
                    <span className="text-ink/75">
                      , {p.where}
                      {p.years ? ` (${p.years})` : ""}
                    </span>
                  </li>
                ))}
              </ul>
              <ul className="list-disc space-y-3 pl-5 marker:text-clay-500">
                {training.other.map((o) => (
                  <li key={o} className="text-base leading-relaxed text-ink/80">
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
