import { useState } from "react";
import { training, type TimelineItem } from "../data/clinic";
import { ArchLines, Ornament } from "./Decor";

function Items({ items }: { items: TimelineItem[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-5 md:grid-cols-2">
      {items.map((i) => (
        <li key={i.title + (i.years ?? "")} className="leading-relaxed">
          {i.years && <p className="text-sm font-medium uppercase tracking-wide text-petroleo">{i.years}</p>}
          <p className="text-base font-medium text-petroleo">{i.title}</p>
          {i.where && <p className="text-base text-petroleo">{i.where}</p>}
          {i.note && <p className="text-base text-petroleo">{i.note}</p>}
        </li>
      ))}
    </ul>
  );
}

export default function Training() {
  const [tab, setTab] = useState(0);

  return (
    <section id="formacao" className="section bg-areia">
      <ArchLines rings={5} className="pointer-events-none absolute -right-12 -bottom-6 hidden h-[26rem] w-[19rem] text-marfim md:block" />
      <div className="container-x relative grid items-start gap-7 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
        <div>
          <h2 className="h2 md:!text-[2.6rem]">{training.title}</h2>
          <Ornament className="mt-4" tone="text-petroleo" />
          <div className="prose-d mt-5 !text-base">
            {training.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div role="tablist" aria-label="Formação" className="mt-6 flex flex-col gap-2.5">
            {training.categories.map((c, i) => (
              <button
                key={c.label}
                type="button"
                role="tab"
                id={`aba-formacao-${i}`}
                aria-selected={i === tab}
                aria-controls="painel-formacao"
                onClick={() => setTab(i)}
                className={`rounded-xl border px-4 py-3 text-left text-base font-medium leading-snug transition-colors duration-150 ${
                  i === tab
                    ? "border-petroleo bg-petroleo text-marfim"
                    : "border-salvia text-petroleo hover:border-salvia"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div id="painel-formacao" role="tabpanel" aria-labelledby={`aba-formacao-${tab}`} className="md:pt-2">
          <Items items={training.categories[tab].items} />
        </div>
      </div>
    </section>
  );
}
